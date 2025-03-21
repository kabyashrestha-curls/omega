import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    const result = await query('SELECT * FROM about ORDER BY id LIMIT 1');
    const aboutData = result.rows[0];

    // Ensure our_team is parsed correctly
    if (aboutData.our_team) {
      try {
        aboutData.our_team = JSON.parse(aboutData.our_team);
      } catch (error) {
        console.error("Error parsing our_team:", error);
        aboutData.our_team = [];
      }
    }

    res.status(200).json(aboutData);
  } catch (error) {
    console.error('Error fetching about data:', error);
    res.status(500).json({ error: 'Error fetching about data' });
  }
}
