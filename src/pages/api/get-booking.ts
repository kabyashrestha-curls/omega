import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (req.method === 'GET') {
    try {
      const { rows } = await pool.query('SELECT * FROM bookings WHERE id = $1', [id]);
      if (rows.length === 0) {
        return res.status(404).json({ error: 'Booking not found' });
      }
      res.status(200).json(rows[0]);
    } catch (error) {
      console.error('Error fetching booking:', error);
      res.status(500).json({ error: 'Error fetching booking' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
