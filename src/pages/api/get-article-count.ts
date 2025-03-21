// pages/api/get-article-count.ts

import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const getArticleCount = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT COUNT(*) FROM articles');
    const count = result.rows[0].count;
    client.release();
    res.status(200).json({ count });
  } catch (error) {
    console.error('Error fetching article count:', error);
    res.status(500).json({ error: 'Error fetching article count' });
  }
};

export default getArticleCount;
