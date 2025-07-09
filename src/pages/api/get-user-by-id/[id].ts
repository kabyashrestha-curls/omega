import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

// Initialize PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const getUserById = async (req: NextApiRequest, res: NextApiResponse) => {
  const { id } = req.query;

  // Allow only GET
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Validate ID
  if (!id || isNaN(Number(id))) {
    return res.status(400).json({ error: 'Invalid or missing user ID' });
  }

  try {
    const client = await pool.connect();

    const result = await client.query(
      `SELECT id, name, profession, bio, profile_image_url, phone, email FROM users WHERE id = $1`,
      [id]
    );

    client.release();

    if (result.rows.length > 0) {
      res.status(200).json(result.rows[0]);
    } else {
      res.status(404).json({ error: 'User not found' });
    }
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Error fetching user' });
  }
};

export default getUserById;
