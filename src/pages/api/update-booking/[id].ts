// pages/api/update-booking/[id].ts
import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db'; // Import the query function for database operations
import { verify } from 'jsonwebtoken';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Allow only PUT requests
  if (req.method !== 'PUT') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    // Retrieve the booking ID from the request query
    const { id } = req.query;

    // Verify JWT token from the request headers for authorization
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId; // Get the user ID from the decoded token

    // Destructure data from the request body
    const { group_size, start_date, end_date, total_price, porters_count } = req.body;

    // Update the booking record in the database
    const updateResult = await query(
      'UPDATE bookings SET group_size = $1, start_date = $2, end_date = $3, total_price = $4, porters_count = $5 WHERE id = $6 AND user_id = $7 RETURNING id',
      [group_size, start_date, end_date, total_price, porters_count, id, userId]
    );

    // Check if the booking was found and updated
    if (updateResult.rows.length > 0) {
      res.status(200).json({ message: 'Booking updated successfully' });
    } else {
      res.status(404).json({ error: 'Booking not found or not authorized' });
    }
  } catch (error) {
    console.error('Error updating booking:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}
