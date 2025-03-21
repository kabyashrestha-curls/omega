import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  // Check if ID is provided
  if (!id) {
    return res.status(400).json({ error: 'Booking ID is required' });
  }

  try {
    // Fetch the booking from the database using the provided ID
    const { rows } = await pool.query('SELECT * FROM bookings WHERE id = $1', [id]);

    // If no booking found, return 404 error
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    // Send back the found booking
    res.status(200).json(rows[0]);
  } catch (error) {
    console.error('Error fetching booking:', error);
    res.status(500).json({ error: 'Error fetching booking' });
  }
}
