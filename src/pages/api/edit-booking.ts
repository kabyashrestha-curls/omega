import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (req.method === 'PUT') {
    const { tour_title, group_size, start_date, end_date, total_price, booking_status } = req.body;

    try {
      await pool.query(
        'UPDATE bookings SET tour_title = $1, group_size = $2, start_date = $3, end_date = $4, total_price = $5, booking_status = $6 WHERE id = $7',
        [tour_title, group_size, start_date, end_date, total_price, booking_status, id]
      );
      res.status(200).json({ message: 'Booking updated successfully' });
    } catch (error) {
      console.error('Error updating booking:', error);
      res.status(500).json({ error: 'Error updating booking' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
