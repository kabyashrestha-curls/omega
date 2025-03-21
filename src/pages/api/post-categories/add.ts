import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URLS,
});

const addCategory = async (req: NextApiRequest, res: NextApiResponse) => {
  const { name, slug, icon } = req.body;

  try {
    const client = await pool.connect();
    const result = await client.query(
      'INSERT INTO categories (name, slug, icon) VALUES ($1, $2, $3) RETURNING *',
      [name, slug, icon]
    );
    client.release();
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Error adding category:', error);
    res.status(500).json({ error: 'Error adding category' });
  }
};

export default addCategory;
