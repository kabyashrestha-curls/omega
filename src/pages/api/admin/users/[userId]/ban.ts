import { NextApiResponse } from 'next';
import { withAdminAuth, AuthenticatedRequest, createAuditLog } from '../../../../../middleware/adminAuth';
import { query } from '../../../../../lib/dbs';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
    if (req.method === 'POST') {
        return banUser(req, res);
    } else if (req.method === 'DELETE') {
        return unbanUser(req, res);
    }

    return res.status(405).json({ error: 'Method not allowed' });
}

async function banUser(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
        const { userId } = req.query;
        const { reason, expiresAt } = req.body;

        if (!userId || !reason) {
            return res.status(400).json({ error: 'User ID and reason are required' });
        }

        // Check if user exists
        const userResult = await query('SELECT * FROM users WHERE id = $1', [userId]);
        const user = userResult.rows[0];

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Check if user is already banned
        const existingBan = await query(`
      SELECT id FROM user_bans 
      WHERE user_id = $1 AND is_active = true
    `, [userId]);

        if (existingBan.rows.length > 0) {
            return res.status(400).json({ error: 'User is already banned' });
        }

        // Create ban record
        await query(`
      INSERT INTO user_bans (user_id, banned_by, reason, expires_at)
      VALUES ($1, $2, $3, $4)
    `, [userId, req.user.id, reason, expiresAt || null]);

        // Update user status
        await query('UPDATE users SET status = $1 WHERE id = $2', ['banned', userId]);

        // Create audit log
        await createAuditLog(
            req.user.id,
            'BAN_USER',
            'users',
            Number(userId),
            null,
            { reason, expiresAt }
        );

        res.status(200).json({ message: 'User banned successfully' });
    } catch (error) {
        console.error('Error banning user:', error);
        res.status(500).json({ error: 'Failed to ban user' });
    }
}

async function unbanUser(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
        const { userId } = req.query;

        if (!userId) {
            return res.status(400).json({ error: 'User ID is required' });
        }

        // Check if user exists
        const userResult = await query('SELECT * FROM users WHERE id = $1', [userId]);
        const user = userResult.rows[0];

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Deactivate all active bans
        await query(`
      UPDATE user_bans 
      SET is_active = false 
      WHERE user_id = $1 AND is_active = true
    `, [userId]);

        // Update user status back to active
        await query('UPDATE users SET status = $1 WHERE id = $2', ['active', userId]);

        // Create audit log
        await createAuditLog(
            req.user.id,
            'UNBAN_USER',
            'users',
            Number(userId),
            null,
            null
        );

        res.status(200).json({ message: 'User unbanned successfully' });
    } catch (error) {
        console.error('Error unbanning user:', error);
        res.status(500).json({ error: 'Failed to unban user' });
    }
}

export default withAdminAuth(handler, ['users.update']);
