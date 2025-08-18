import { NextApiResponse } from 'next';
import { withAdminAuth, AuthenticatedRequest, createAuditLog } from '../../../../middleware/adminAuth';
import { query } from '../../../../lib/dbs';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
    if (req.method === 'GET') {
        return getUsersForAdmin(req, res);
    } else if (req.method === 'PUT') {
        return updateUser(req, res);
    } else if (req.method === 'DELETE') {
        return deleteUser(req, res);
    }

    return res.status(405).json({ error: 'Method not allowed' });
}

async function getUsersForAdmin(req: AuthenticatedRequest, res: NextApiResponse) {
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
        let whereClause = 'WHERE 1=1';
        const queryParams: any[] = [];
        let paramCount = 0;

        if (search) {
            paramCount++;
            whereClause += ` AND (name ILIKE $${paramCount} OR email ILIKE $${paramCount})`;
            queryParams.push(`%${search}%`);
        }

        if (status) {
            paramCount++;
            whereClause += ` AND status = $${paramCount}`;
            queryParams.push(status);
        }

        // Get total count
        const countResult = await query(`
      SELECT COUNT(*) as total FROM users ${whereClause}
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

async function updateUser(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
        const { userId } = req.query;
        const { name, email, status, verified } = req.body;

        if (!userId) {
            return res.status(400).json({ error: 'User ID is required' });
        }

        // Get current user data for audit log
        const currentUserResult = await query('SELECT * FROM users WHERE id = $1', [userId]);
        const currentUser = currentUserResult.rows[0];

        if (!currentUser) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Update user
        const result = await query(`
      UPDATE users 
      SET name = $1, email = $2, status = $3, verified = $4, updated_at = CURRENT_TIMESTAMP
      WHERE id = $5
      RETURNING *
    `, [name, email, status, verified, userId]);

        const updatedUser = result.rows[0];

        // Create audit log
        await createAuditLog(
            req.user.id,
            'UPDATE_USER',
            'users',
            Number(userId),
            currentUser,
            updatedUser
        );

        res.status(200).json({ message: 'User updated successfully', user: updatedUser });
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ error: 'Failed to update user' });
    }
}

async function deleteUser(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
        const { userId } = req.query;

        if (!userId) {
            return res.status(400).json({ error: 'User ID is required' });
        }

        // Get user data for audit log
        const userResult = await query('SELECT * FROM users WHERE id = $1', [userId]);
        const user = userResult.rows[0];

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Soft delete - update status instead of actual deletion
        await query('UPDATE users SET status = $1 WHERE id = $2', ['deleted', userId]);

        // Create audit log
        await createAuditLog(
            req.user.id,
            'DELETE_USER',
            'users',
            Number(userId),
            user,
            null
        );

        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ error: 'Failed to delete user' });
    }
}

export default withAdminAuth(handler, ['users.read', 'users.update', 'users.delete']);
