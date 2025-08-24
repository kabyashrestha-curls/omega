import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
    connectionString: process.env.DATABASE_URLS,
});

// Helper: get user ID from token (implement your own logic)
async function getUserIdFromToken(req: NextApiRequest): Promise<number | null> {
    // Example: extract user ID from JWT in Authorization header
    // You should replace this with your actual auth logic
    const auth = req.headers.authorization;
    if (!auth) return null;
    // ...existing code to verify token and extract user ID...
    return null; // Replace with actual user ID
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const userId = await getUserIdFromToken(req);
    if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    if (req.method === 'GET') {
        // Get all bookmarks for user
        try {
            const { rows } = await pool.query('SELECT property_id FROM user_bookmarks WHERE user_id = $1', [userId]);
            res.status(200).json({ bookmarks: rows.map(r => r.property_id) });
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch bookmarks' });
        }
    } else if (req.method === 'POST') {
        // Add or remove bookmark
        const { propertyId, action } = req.body;
        if (!propertyId || !['add', 'remove'].includes(action)) {
            return res.status(400).json({ error: 'Invalid request' });
        }
        try {
            if (action === 'add') {
                await pool.query('INSERT INTO user_bookmarks (user_id, property_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [userId, propertyId]);
            } else {
                await pool.query('DELETE FROM user_bookmarks WHERE user_id = $1 AND property_id = $2', [userId, propertyId]);
            }
            res.status(200).json({ success: true });
        } catch (error) {
            res.status(500).json({ error: 'Failed to update bookmark' });
        }
    } else {
        res.status(405).json({ error: 'Method not allowed' });
    }
}
