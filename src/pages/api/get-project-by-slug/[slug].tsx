import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const getProjectBySlug = async (req: NextApiRequest, res: NextApiResponse) => {
  const { slug } = req.query;

  try {
    const client = await pool.connect();
    const result = await client.query('SELECT * FROM projects WHERE slug = $1', [slug]);
    client.release();

    if (result.rows.length > 0) {
      res.status(200).json(result.rows[0]);
    } else {
      res.status(404).json({ error: 'Project not found' });
    }
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ error: 'Error fetching project' });
  }
};

export default getProjectBySlug;
