import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../lib/db'; // Ensure you have a db connection module

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    // Log the user ID for debugging
    console.log('Decoded user ID:', userId);

    const { tour_title, group_size, porters_count, start_date, end_date, total_price, listing_slug } = req.body;

    // Log the request body for debugging
    console.log('Request body:', req.body);

    if (!tour_title || !group_size || !start_date || !end_date || !total_price || !listing_slug) {
      return res.status(400).json({ error: 'Missing required booking fields' });
    }

    // Log the values being inserted into the database
    console.log('Inserting booking with values:', {
      userId,
      tour_title,
      group_size,
      porters_count,
      start_date,
      end_date,
      total_price,
      listing_slug,
    });

    const result = await query(
      'INSERT INTO bookings (user_id, tour_title, group_size, porters_count, start_date, end_date, total_price, listing_slug) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [userId, tour_title, group_size, porters_count, start_date, end_date, total_price, listing_slug]
    );

    // Log the result of the insertion
    console.log('Booking created:', result.rows[0]);

    res.status(201).json(result.rows[0]);
  } catch (error) {
    if (error instanceof Error) {
      console.error('Error creating booking:', error.message);

      if (error.name === 'JsonWebTokenError') {
        return res.status(401).json({ error: 'Invalid token' });
      }
    }
    
    res.status(500).json({ error: 'Error creating booking' });
  }
}
