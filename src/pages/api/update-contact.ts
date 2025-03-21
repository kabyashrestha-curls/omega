// update-contact.ts

import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  const { address, phone, email, hours, facebook_url, twitter_url, linkedin_url, map_iframe } = req.body;

  try {
    // Assuming you only have one contact information record
    const updateResult = await query(
      'UPDATE contact SET address = $1, phone = $2, email = $3, hours = $4, facebook_url = $5, twitter_url = $6, linkedin_url = $7, map_iframe = $8 WHERE id = 1 RETURNING id',
      [address, phone, email, hours, facebook_url, twitter_url, linkedin_url, map_iframe]
    );

    if (updateResult.rows.length > 0) {
      res.status(200).json({ message: 'Contact information updated successfully' });
    } else {
      res.status(404).json({ error: 'Contact information not found or not updated' });
    }
  } catch (error) {
    console.error('Error updating contact information:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}


