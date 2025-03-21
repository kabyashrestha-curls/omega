import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const getRecentProjects = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const client = await pool.connect();
    // Modify the query to fetch recent posts, here ordering by created_at descending and limiting to 5 posts
    const result = await client.query('SELECT * FROM projects ORDER BY created_at DESC LIMIT 3');
    const posts = result.rows;
    client.release();
    res.status(200).json(posts);
  } catch (error) {
    console.error('Error fetching recent posts:', error);
    res.status(500).json({ error: 'Error fetching recent posts' });
  }
};

export default getRecentProjects;
