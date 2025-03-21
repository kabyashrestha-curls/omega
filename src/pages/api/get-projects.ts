// pages/api/get-projects.ts

import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const getProjects = async (req: NextApiRequest, res: NextApiResponse) => {
  const { userId } = req.query; // Extract userId from query parameters

  if (!userId) {
    return res.status(400).json({ error: 'Missing userId in query parameters' });
  }

  try {
    const client = await pool.connect();
    const result = await client.query('SELECT * FROM projects WHERE user_id = $1', [userId]);
    const projects = result.rows;
    client.release();
    res.status(200).json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: 'Error fetching projects' });
  }
};

export default getProjects;
