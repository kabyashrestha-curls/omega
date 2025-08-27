import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
    connectionString: process.env.DATABASE_URLS,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const limit = parseInt((req.query.limit as string) || '10', 10);
    try {
        const query = 'SELECT * FROM properties ORDER BY created_at DESC LIMIT $1';
        const { rows } = await pool.query(query, [limit]);
        res.status(200).json(rows);
    } catch (error) {
        console.error('Error fetching latest properties:', error);
        res.status(500).json({ error: 'Error fetching latest properties' });
    }
}
