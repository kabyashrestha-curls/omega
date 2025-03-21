// pages/api/get-popular-posts.ts

import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const getPopularPosts = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT id, title, view_count, slug FROM posts ORDER BY view_count DESC LIMIT 5');
    const popularPosts = result.rows;
    client.release();
    res.status(200).json(popularPosts);
  } catch (error) {
    console.error('Error fetching popular posts:', error);
    res.status(500).json({ error: 'Error fetching popular posts' });
  }
};

export default getPopularPosts;
