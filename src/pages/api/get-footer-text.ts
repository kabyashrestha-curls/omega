import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    const result = await query('SELECT copyright_text FROM branding LIMIT 1');
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Footer text not found' });
    }
    res.status(200).json({ copyright_text: result.rows[0].copyright_text });
  } catch (error) {
    console.error('Error fetching footer text:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}
