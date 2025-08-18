import { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../utils/jwt';
import { query } from '../lib/dbs';

export interface AdminUser {
    id: number;
    user_id: number;
    role_id: number;
    is_super_admin: boolean;
    status: string;
    permissions: any;
    role_name: string;
    user_name: string;
    user_email: string;
}

export interface AuthenticatedRequest extends NextApiRequest {
    user: AdminUser;
}

export function withAdminAuth(
    handler: (req: AuthenticatedRequest, res: NextApiResponse) => Promise<void | NextApiResponse>,
    requiredPermissions?: string[]
) {
    return async (req: NextApiRequest, res: NextApiResponse) => {
        try {
            const token = req.headers.authorization?.split(' ')[1];

            if (!token) {
                return res.status(401).json({ error: 'Authentication token required' });
            }

            const decoded = verifyToken(token);
            if (!decoded || typeof decoded === 'string') {
                return res.status(401).json({ error: 'Invalid or expired token' });
            }

            // Get admin user details with role and permissions
            const adminResult = await query(`
        SELECT 
          au.id,
          au.user_id,
          au.role_id,
          au.is_super_admin,
          au.status,
          ar.permissions,
          ar.name as role_name,
          u.name as user_name,
          u.email as user_email
        FROM admin_users au
        JOIN users u ON au.user_id = u.id
        LEFT JOIN admin_roles ar ON au.role_id = ar.id
        WHERE au.user_id = $1 AND au.status = 'active'
      `, [(decoded as any).userId]);

            const adminUser = adminResult.rows[0];

            if (!adminUser) {
                return res.status(403).json({ error: 'Access denied. Admin privileges required.' });
            }

            // Check if user is banned
            const banResult = await query(`
        SELECT id FROM user_bans 
        WHERE user_id = $1 AND is_active = true 
        AND (expires_at IS NULL OR expires_at > NOW())
      `, [adminUser.user_id]);

            if (banResult.rows.length > 0) {
                return res.status(403).json({ error: 'User is banned' });
            }

            // Check specific permissions if required
            if (requiredPermissions && !adminUser.is_super_admin) {
                const permissions = adminUser.permissions || {};
                const hasPermission = checkPermissions(permissions, requiredPermissions);

                if (!hasPermission) {
                    return res.status(403).json({ error: 'Insufficient permissions' });
                }
            }

            // Log admin action
            await logAdminAction(req, adminUser.id);

            // Add admin user to request
            (req as AuthenticatedRequest).user = adminUser;

            return handler(req as AuthenticatedRequest, res);
        } catch (error) {
            console.error('Admin auth error:', error);
            return res.status(500).json({ error: 'Authentication failed' });
        }
    };
}

function checkPermissions(permissions: any, required: string[]): boolean {
    for (const permission of required) {
        const [entity, action] = permission.split('.');
        if (!permissions[entity] || !permissions[entity][action]) {
            return false;
        }
    }
    return true;
}

async function logAdminAction(req: NextApiRequest, adminUserId: number) {
    try {
        const ip = req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || req.socket.remoteAddress;
        const userAgent = req.headers['user-agent'];

        await query(`
      INSERT INTO audit_logs (admin_user_id, action, entity_type, ip_address, user_agent)
      VALUES ($1, $2, $3, $4, $5)
    `, [
            adminUserId,
            `${req.method} ${req.url}`,
            'api_access',
            Array.isArray(ip) ? ip[0] : ip,
            userAgent
        ]);
    } catch (error) {
        console.error('Error logging admin action:', error);
    }
}

export async function createAuditLog(
    adminUserId: number,
    action: string,
    entityType: string,
    entityId: number | null = null,
    oldValues: any = null,
    newValues: any = null
) {
    try {
        await query(`
      INSERT INTO audit_logs (admin_user_id, action, entity_type, entity_id, old_values, new_values)
      VALUES ($1, $2, $3, $4, $5, $6)
    `, [
            adminUserId,
            action,
            entityType,
            entityId,
            oldValues ? JSON.stringify(oldValues) : null,
            newValues ? JSON.stringify(newValues) : null
        ]);
    } catch (error) {
        console.error('Error creating audit log:', error);
    }
}
