import { NextApiResponse } from 'next';
import { withAdminAuth, AuthenticatedRequest } from '../../../middleware/adminAuth';
import { query } from '../../../lib/dbs';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const {
            page = 1,
            limit = 20,
            search = '',
            status = '',
            sortBy = 'created_at',
            sortOrder = 'DESC'
        } = req.query;

        const offset = (Number(page) - 1) * Number(limit);
        let whereClause = 'WHERE u.status != $1';
        const queryParams: any[] = ['deleted'];
        let paramCount = 1;

        if (search) {
            paramCount++;
            whereClause += ` AND (u.name ILIKE $${paramCount} OR u.email ILIKE $${paramCount})`;
            queryParams.push(`%${search}%`);
        }

        if (status) {
            paramCount++;
            whereClause += ` AND u.status = $${paramCount}`;
            queryParams.push(status);
        }

        // Get total count
        const countResult = await query(`
      SELECT COUNT(*) as total FROM users u ${whereClause}
    `, queryParams);

        // Get users with ban status and admin status
        paramCount++;
        const offsetParam = paramCount;
        paramCount++;
        const limitParam = paramCount;

        const usersResult = await query(`
      SELECT 
        u.id,
        u.name,
        u.email,
        u.phone,
        u.status,
        u.verified,
        u.created_at,
        u.last_login,
        u.login_attempts,
        u.locked_until,
        CASE WHEN ub.id IS NOT NULL THEN true ELSE false END as is_banned,
        ub.reason as ban_reason,
        ub.expires_at as ban_expires,
        CASE WHEN au.id IS NOT NULL THEN true ELSE false END as is_admin,
        ar.name as admin_role
      FROM users u
      LEFT JOIN user_bans ub ON u.id = ub.user_id AND ub.is_active = true
      LEFT JOIN admin_users au ON u.id = au.user_id AND au.status = 'active'
      LEFT JOIN admin_roles ar ON au.role_id = ar.id
      ${whereClause}
      ORDER BY u.${sortBy} ${sortOrder}
      LIMIT $${limitParam} OFFSET $${offsetParam}
    `, [...queryParams, Number(limit), offset]);

        const totalUsers = parseInt(countResult.rows[0].total);
        const totalPages = Math.ceil(totalUsers / Number(limit));

        res.status(200).json({
            users: usersResult.rows,
            pagination: {
                currentPage: Number(page),
                totalPages,
                totalUsers,
                hasNext: Number(page) < totalPages,
                hasPrev: Number(page) > 1
            }
        });
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: 'Failed to fetch users' });
    }
}

export default withAdminAuth(handler, ['users.read']);
