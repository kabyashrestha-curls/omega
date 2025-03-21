import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URLS,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: 'Listing ID is required' });
  }

  try {
    // Fetch the listing from the database using the provided ID
    const { rows } = await pool.query('SELECT * FROM dxnations WHERE id = $1', [id]);

    // If no listing found, return 404 error
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    // Send back the found listing
    res.status(200).json(rows[0]);
  } catch (error) {
    console.error('Error fetching listing:', error);
    res.status(500).json({ error: 'Error fetching listing' });
  }
}
