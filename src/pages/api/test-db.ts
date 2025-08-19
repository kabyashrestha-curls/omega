import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const client = await pool.connect();

        // Test basic connection
        const result = await client.query('SELECT COUNT(*) FROM users');
        const userCount = result.rows[0].count;

        // Get a sample user
        const sampleResult = await client.query('SELECT id, name, profession FROM users LIMIT 1');
        const sampleUser = sampleResult.rows[0] || null;

        client.release();

        res.status(200).json({
            status: 'Database connection successful',
            userCount,
            sampleUser
        });
    } catch (error) {
        console.error('Database test error:', error);
        res.status(500).json({
            error: 'Database connection failed',
            details: error instanceof Error ? error.message : 'Unknown error'
        });
    }
}
