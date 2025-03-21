// pages/api/get-contact.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    const result = await query('SELECT * FROM contact');
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Contact information not found' });
    }
    res.status(200).json(result.rows[0]); // Assuming there's only one contact record
  } catch (error) {
    console.error('Error fetching contact information:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}
