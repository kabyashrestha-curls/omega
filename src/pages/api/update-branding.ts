import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { logo_url, copyright_text } = req.body;

    try {
      await query(
        `INSERT INTO branding (logo_url, copyright_text)
         VALUES ($1, $2)
         ON CONFLICT DO UPDATE
         SET logo_url = EXCLUDED.logo_url,
             copyright_text = EXCLUDED.copyright_text`,
        [logo_url, copyright_text]
      );
      res.status(200).json({ message: 'Branding updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error updating branding data' });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
