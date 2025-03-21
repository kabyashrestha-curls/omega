import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      // Fetch existing branding data
      const result = await query('SELECT logo_url, copyright_text FROM branding LIMIT 1');
      const branding = result.rows[0] || { logo_url: null, copyright_text: null };
      res.status(200).json(branding);
    } catch (error) {
      console.error('Error fetching branding data:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  } else if (req.method === 'POST') {
    const { logo_url, copyright_text } = req.body;

    try {
      // Check if a branding record exists
      const existingResult = await query('SELECT logo_url, copyright_text FROM branding LIMIT 1');
      const existingBranding = existingResult.rows[0] || { logo_url: null, copyright_text: null };

      if (existingBranding.logo_url || existingBranding.copyright_text) {
        // Update existing record
        const updateQuery = `
          UPDATE branding
          SET logo_url = COALESCE($1, logo_url),
              copyright_text = COALESCE($2, copyright_text)
          WHERE EXISTS (SELECT 1 FROM branding LIMIT 1)
        `;

        await query(updateQuery, [logo_url, copyright_text]);
      } else {
        // Insert new record if none exists
        const insertQuery = `
          INSERT INTO branding (logo_url, copyright_text)
          VALUES ($1, $2)
        `;

        await query(insertQuery, [logo_url, copyright_text]);
      }

      res.status(200).json({ message: 'Branding updated successfully' });
    } catch (error) {
      console.error('Error updating branding data:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  } else {
    res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }
}
