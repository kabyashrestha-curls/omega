// pages/api/get-post-count.ts

import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const getPostCount = async (req: NextApiRequest, res: NextApiResponse) => {
  const { userId } = req.query;

  if (!userId) {
    return res.status(400).json({ error: 'Missing userId in query parameters' });
  }

  try {
    const client = await pool.connect();
    const result = await client.query('SELECT COUNT(*) FROM properties WHERE user_id = $1', [userId]);
    const count = result.rows[0].count;
    client.release();
    res.status(200).json({ count });
  } catch (error) {
    console.error('Error fetching post count:', error);
    res.status(500).json({ error: 'Error fetching post count' });
  }
};

export default getPostCount;
