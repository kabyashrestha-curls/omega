import { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../../../utils/jwt';
import { query } from '../../../lib/dbs';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const token = req.headers.authorization?.split(' ')[1];
    const { adminKey } = req.body;
    
    if (!token) {
      return res.status(401).json({ error: 'Authentication token required' });
    }

    if (!adminKey) {
      return res.status(400).json({ error: 'Super admin key is required' });
    }

    // Verify the admin key (should be set in environment variables)
    const SUPER_ADMIN_KEY = process.env.SUPER_ADMIN_KEY || 'omega-super-admin-2024-secure';
    
    if (adminKey !== SUPER_ADMIN_KEY) {
      // Log failed attempt for security
      console.warn(`Failed super admin access attempt with key: ${adminKey.substring(0, 5)}... at ${new Date().toISOString()}`);
      return res.status(403).json({ error: 'Invalid super admin key' });
    }

    const decoded = verifyToken(token);
    if (!decoded || typeof decoded === 'string') {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    const userId = (decoded as any).userId;

    // Check if user exists and is active
    const userResult = await query('SELECT * FROM users WHERE id = $1 AND status = $2', [userId, 'active']);
    const user = userResult.rows[0];

    if (!user) {
      return res.status(403).json({ error: 'User not found or inactive' });
    }

    // Check if user is already an admin
    const adminResult = await query(`
      SELECT au.*, ar.name as role_name 
      FROM admin_users au 
      LEFT JOIN admin_roles ar ON au.role_id = ar.id 
      WHERE au.user_id = $1 AND au.status = 'active'
    `, [userId]);

    let adminUser = adminResult.rows[0];

    // If not an admin, create super admin record
    if (!adminUser) {
      // Get or create super admin role
      let roleResult = await query('SELECT id FROM admin_roles WHERE name = $1', ['Super Admin']);
      
      if (roleResult.rows.length === 0) {
        roleResult = await query(`
          INSERT INTO admin_roles (name, permissions) 
          VALUES ($1, $2) 
          RETURNING id
        `, [
          'Super Admin', 
          JSON.stringify({
            "users": {"read": true, "create": true, "update": true, "delete": true},
            "content": {"read": true, "create": true, "update": true, "delete": true, "moderate": true},
            "system": {"read": true, "update": true},
            "logs": {"read": true}
          })
        ]);
      }

      const roleId = roleResult.rows[0].id;

      // Create admin user record
      await query(`
        INSERT INTO admin_users (user_id, role_id, is_super_admin, status)
        VALUES ($1, $2, $3, $4)
      `, [userId, roleId, true, 'active']);

      // Fetch the newly created admin user
      const newAdminResult = await query(`
        SELECT au.*, ar.name as role_name 
        FROM admin_users au 
        LEFT JOIN admin_roles ar ON au.role_id = ar.id 
        WHERE au.user_id = $1 AND au.status = 'active'
      `, [userId]);

      adminUser = newAdminResult.rows[0];
    }

    // Log successful super admin access
    console.log(`Super admin access granted to user ${user.email} at ${new Date().toISOString()}`);

    // Create audit log for super admin access
    try {
      await query(`
        INSERT INTO audit_logs (admin_user_id, action, entity_type, ip_address, user_agent)
        VALUES ($1, $2, $3, $4, $5)
      `, [
        adminUser.id,
        'SUPER_ADMIN_LOGIN',
        'authentication',
        req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || req.socket.remoteAddress,
        req.headers['user-agent']
      ]);
    } catch (auditError) {
      console.error('Failed to create audit log:', auditError);
    }

    res.status(200).json({ 
      message: 'Super admin access granted',
      adminUser: {
        id: adminUser.id,
        user_id: adminUser.user_id,
        role_id: adminUser.role_id,
        is_super_admin: adminUser.is_super_admin,
        status: adminUser.status,
        role_name: adminUser.role_name,
        user_name: user.name,
        user_email: user.email
      }
    });

  } catch (error) {
    console.error('Super admin verification error:', error);
    res.status(500).json({ error: 'Verification failed' });
  }
}
