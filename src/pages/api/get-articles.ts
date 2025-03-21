// Example backend code for /api/articles endpoint

import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const getArticles = async (_req: NextApiRequest, res: NextApiResponse) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT * FROM articles');
    const articles = result.rows;
    client.release();
    res.status(200).json(articles);
  } catch (error) {
    console.error('Error fetching articles:', error);
    res.status(500).json({ error: 'Error fetching articles' });
  }
};

export default getArticles;
