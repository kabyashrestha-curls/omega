import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URLS,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const { title, slug, price, category, image, description } = req.body;
  try {
    const client = await pool.connect();
    await client.query(
      `INSERT INTO products (title, slug, price, category, images, description, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
      [title, slug, price, category, JSON.stringify([image]), description]
    );
    client.release();
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error adding product:', error);
    res.status(500).json({ error: 'Error adding product' });
  }
}
