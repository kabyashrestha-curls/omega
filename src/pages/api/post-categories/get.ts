import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URLS,
});

const getCategories = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const client = await pool.connect();
    // Fetch distinct categories from the posts table
    const result = await client.query('SELECT DISTINCT category FROM posts WHERE category IS NOT NULL ORDER BY category');
    client.release();
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Error fetching categories' });
  }
};

export default getCategories;
