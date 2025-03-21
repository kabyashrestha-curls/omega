// pages/api/get-user-name.ts

import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const getUserName = async (req: NextApiRequest, res: NextApiResponse) => {
  const { userId } = req.query;

  if (!userId) {
    return res.status(400).json({ error: 'Missing userId in query parameters' });
  }

  try {
    const client = await pool.connect();
    const result = await client.query('SELECT name FROM users WHERE id = $1', [userId]);
    const name = result.rows[0].name;
    client.release();
    res.status(200).json({ name });
  } catch (error) {
    console.error('Error fetching user name:', error);
    res.status(500).json({ error: 'Error fetching user name' });
  }
};

export default getUserName;
