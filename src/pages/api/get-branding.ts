// pages/api/get-branding.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const result = await query('SELECT logo_url, copyright_text FROM branding LIMIT 1');
      const branding = result.rows[0] || { logo_url: null, copyright_text: null };
      res.status(200).json(branding);
    } catch (error) {
      console.error('Error fetching branding data:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  } else {
    res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }
}
