import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URLS,
});

const deleteCategory = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method !== 'DELETE') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { slug } = req.query; // Get the slug from the query parameters

  if (typeof slug !== 'string') {
    return res.status(400).json({ error: 'Invalid slug' });
  }

  try {
    const client = await pool.connect();
    const result = await client.query('DELETE FROM categories WHERE slug = $1 RETURNING *', [slug]);
    client.release();

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Category not found' });
    }

    return res.status(200).json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Error deleting category:', error);
    return res.status(500).json({ error: 'Error deleting category' });
  }
};

export default deleteCategory;
