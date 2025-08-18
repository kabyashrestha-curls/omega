import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../lib/dbs';
import bcrypt from 'bcrypt';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { email, password, name } = req.body;

        if (!email || !password || !name) {
            return res.status(400).json({ error: 'Email, password, and name are required' });
        }

        // Check if super admin already exists
        const existingSuperAdmin = await query(`
      SELECT au.id FROM admin_users au
      WHERE au.is_super_admin = true
      LIMIT 1
    `);

        if (existingSuperAdmin.rows.length > 0) {
            return res.status(400).json({ error: 'Super admin already exists' });
        }

        // Check if user exists
        let user;
        const existingUser = await query('SELECT * FROM users WHERE email = $1', [email]);

        if (existingUser.rows.length > 0) {
            user = existingUser.rows[0];
        } else {
            // Create new user
            const hashedPassword = await bcrypt.hash(password, 10);
            const newUserResult = await query(`
        INSERT INTO users (name, email, password, verified, status)
        VALUES ($1, $2, $3, true, 'active')
        RETURNING *
      `, [name, email, hashedPassword]);

            user = newUserResult.rows[0];
        }

        // Get Super Admin role
        const superAdminRole = await query(`
      SELECT id FROM admin_roles WHERE name = 'Super Admin' LIMIT 1
    `);

        if (superAdminRole.rows.length === 0) {
            return res.status(500).json({ error: 'Super Admin role not found. Please run create-admin-tables first.' });
        }

        // Create admin user record
        await query(`
      INSERT INTO admin_users (user_id, role_id, is_super_admin, status)
      VALUES ($1, $2, true, 'active')
    `, [user.id, superAdminRole.rows[0].id]);

        res.status(200).json({
            message: 'Super admin created successfully',
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error('Error creating super admin:', error);
        res.status(500).json({ error: 'Failed to create super admin' });
    }
}
