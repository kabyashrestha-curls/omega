import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const updateCategory = async (req: NextApiRequest, res: NextApiResponse) => {
  const { id, name, slug, icon } = req.body;

  try {
    const client = await pool.connect();
    const result = await client.query(
      'UPDATE categories SET name = $1, slug = $2, icon = $3 WHERE id = $4 RETURNING *',
      [name, slug, icon, id]
    );
    client.release();
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Error updating category:', error);
    res.status(500).json({ error: 'Error updating category' });
  }
};

export default updateCategory;
