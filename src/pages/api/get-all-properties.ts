// pages/api/get-all-lists.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URLS,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { category, page = 1 } = req.query;
  const limit = 2500;
  const offset = (Number(page) - 1) * limit;

  try {
    let query = 'SELECT * FROM properties';
    const values: (string | number)[] = [];

    // Add category filter if specified
    if (category) {
      query += ' WHERE category = $1';
      values.push(category as string);
    }

    // Add pagination
    query += ` ORDER BY created_at DESC LIMIT $${values.length + 1} OFFSET $${values.length + 2}`;
    values.push(limit, offset);

    const { rows } = await pool.query(query, values);
    res.status(200).json(rows);
  } catch (error) {
    console.error('Error fetching listings:', error);
    res.status(500).json({ error: 'Error fetching listings' });
  }
}
