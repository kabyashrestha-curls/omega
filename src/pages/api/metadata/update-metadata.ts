import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  const { title, description } = req.body;

  try {
    // Check if a metadata record exists
    const existingResult = await query('SELECT title, description FROM metadata LIMIT 1');
    const existingMetadata = existingResult.rows[0] || { title: '', description: '' };

    if (existingMetadata.title || existingMetadata.description) {
      // Update existing record
      const updateQuery = `
        UPDATE metadata
        SET title = COALESCE($1, title),
            description = COALESCE($2, description)
        WHERE EXISTS (SELECT 1 FROM metadata LIMIT 1)
      `;
      await query(updateQuery, [title, description]);
    } else {
      // Insert new record if none exists
      const insertQuery = `
        INSERT INTO metadata (title, description)
        VALUES ($1, $2)
      `;
      await query(insertQuery, [title, description]);
    }

    res.status(200).json({ message: 'Metadata updated successfully' });
  } catch (error) {
    console.error('Error updating metadata:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}
