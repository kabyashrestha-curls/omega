// Example backend code for /api/get-project-categories endpoint

import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const getProjectCategories = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const client = await pool.connect();
    const result = await client.query(`
      SELECT categories, COUNT(*) AS project_count
      FROM projects
      GROUP BY categories
    `);
    const categories = result.rows.map(row => ({
      name: row.categories,
      count: parseInt(row.project_count, 10),
    }));
    client.release();
    res.status(200).json(categories);
  } catch (error) {
    console.error('Error fetching project categories:', error);
    res.status(500).json({ error: 'Error fetching project categories' });
  }
};

export default getProjectCategories;
