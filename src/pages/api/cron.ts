// pages/api/cron.ts

import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db'; // Ensure this path is correct for your database query function

// Function to unfeature listings with expired end dates
const unfeatureListings = async () => {
  try {
    // Query listings with expired end date and featured status
    const result = await query(
      `SELECT id, title, feature_end_date 
       FROM lists 
       WHERE feature_end_date < NOW() AND featured = TRUE`
    );

    if (result.rows.length > 0) {
      for (const listing of result.rows) {
        // Unfeature the listing
        await query(
          `UPDATE lists 
           SET featured = FALSE 
           WHERE id = $1`, 
          [listing.id]
        );
        console.log(`Listing with ID ${listing.id} has been unfeatured.`);
      }
    } else {
      console.log('No listings found with expired end dates.');
    }
  } catch (error) {
    console.error('Error in checking and unfeaturing listings:', error);
  }
};

// API route handler
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Security check - prevent unauthorized access
  const authorization = req.headers.authorization || '';
  if (authorization !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).end('Unauthorized');
  }

  // Check if the request method is POST
  if (req.method === 'POST') {
    try {
      // Run the unfeature listings logic
      await unfeatureListings();
      res.status(200).json({ message: 'Listings unfeatured successfully.' });
    } catch (error) {
      console.error('Error unfeaturing listings:', error);
      res.status(500).json({ error: 'Failed to unfeature listings.' });
    }
  } else {
    // Method not allowed
    res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }
}
