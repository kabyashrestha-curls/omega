import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/dbs'; // Ensure this connects to your database

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    try {
      const { callsign, name } = req.body;

      if (!callsign || !name) {
        return res.status(400).json({ error: 'Callsign and name are required' });
      }

      const result = await query(
        `INSERT INTO donors (callsign, name) VALUES ($1, $2) RETURNING *`,
        [callsign, name]
      );

      return res.status(201).json({ message: 'Donor added successfully', donor: result.rows[0] });
    } catch (error) {
      console.error('Error adding donor:', error);
      return res.status(500).json({ error: 'Database error' });
    }
  }

  if (req.method === 'GET') {
    try {
      const result = await query(`SELECT * FROM donors ORDER BY created_at DESC`);
      return res.status(200).json(result.rows);
    } catch (error) {
      console.error('Error fetching donors:', error);
      return res.status(500).json({ error: 'Database error' });
    }
  }

  res.status(405).json({ error: 'Method not allowed' });
}
