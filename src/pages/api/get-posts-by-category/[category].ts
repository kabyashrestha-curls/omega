import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const getPostsByCategory = async (req: NextApiRequest, res: NextApiResponse) => {
  const { category } = req.query;

  if (!category) {
    return res.status(400).json({ error: 'Category is required' });
  }

  try {
    const client = await pool.connect();
    const result = await client.query(
      'SELECT * FROM posts WHERE LOWER(category) = LOWER($1)', // Ensures case-insensitive comparison
      [category]
    );
    const posts = result.rows;
    client.release();
    res.status(200).json(posts);
  } catch (error) {
    console.error('Error fetching posts by category:', error);
    res.status(500).json({ error: 'Error fetching posts by category' });
  }
};

export default getPostsByCategory;
