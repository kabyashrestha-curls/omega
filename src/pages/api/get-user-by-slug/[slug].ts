import type { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query;

  if (!slug || typeof slug !== 'string') {
    return res.status(400).json({ error: 'Invalid slug' });
  }

  try {
    const client = await pool.connect();
    const result = await client.query(
      `SELECT id, name, profession, bio, profile_image_url, cover_image_url, youtube_url, slug, phone,
              province, district, municipality, ward_number
       FROM users
       WHERE slug = $1
       LIMIT 1`,
      [slug]
    );
    
    client.release();

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching user by slug:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
}
