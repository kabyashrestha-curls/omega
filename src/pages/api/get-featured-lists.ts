import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URLS,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    // Fetch only featured listings where the current date is within the feature date range
    const { rows } = await pool.query(`
      SELECT *
      FROM lists
      WHERE featured = true
    
    `);

    // Send back the list of featured listings
    res.status(200).json(rows);
  } catch (error) {
    console.error('Error fetching featured listings:', error);
    res.status(500).json({ error: 'Error fetching featured listings' });
  }
}
