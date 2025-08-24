import type { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

// PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const profession = req.query.profession as string;

  if (!profession) {
    return res.status(400).json({ error: 'Missing profession' });
  }

  try {
    const client = await pool.connect();

    const result = await client.query(
      `SELECT 
         id, 
         name, 
         profession, 
         profile_image_url,
         CONCAT(LOWER(REPLACE(name, ' ', '-')), '-', id) AS slug
       FROM users 
       WHERE profession = $1 
       ORDER BY id DESC 
       LIMIT 20`,
      [profession]
    );

    client.release();
    // Make sure slug is included in the response
    const usersWithSlug = result.rows.map((r) => ({ ...r, slug: r.slug }));

    res.status(200).json(usersWithSlug);
  } catch (error) {
    console.error('Error fetching users by profession:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
}
