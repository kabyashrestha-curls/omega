// pages/api/bookings/get-bookings.ts

import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../lib/db'; // Adjust the path as necessary

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    const result = await query(`
      SELECT 
        b.id,
        b.tour_title,
        b.group_size,
        b.porters_count,
        b.start_date,
        b.end_date,
        b.total_price,
        b.booking_status,
        b.listing_slug,
        l.image_urls[1] AS listing_image -- Fetching the first image
      FROM 
        bookings b
      JOIN 
        listings l ON b.listing_slug = l.slug -- Join on the slug
      WHERE 
        b.user_id = $1
    `, [userId]);

    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ error: 'Error fetching bookings' });
  }
}
