// pages/api/get-logo.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    // Query to fetch the logo URL from the branding table
    const result = await query('SELECT logo_url FROM branding LIMIT 1');
    

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Logo not found' });
    }

    const { logo_url } = result.rows[0];
    if (!logo_url) {
      return res.status(404).json({ error: 'Logo URL is empty' });
    }

    res.status(200).json({ logo_url });
  } catch (error) {
    console.error('Error fetching logo:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}
