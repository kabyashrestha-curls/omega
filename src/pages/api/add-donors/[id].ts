import type { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg'; // Or any other database client

const pool = new Pool({
  connectionString: process.env.POSTGRES_URL, // Use the environment variable for connection string
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Donor ID is required.' });
  }

  try {
    // Handle DELETE request
    if (req.method === 'DELETE') {
      const result = await pool.query('DELETE FROM donors WHERE id = $1 RETURNING *', [id]);

      if (result.rowCount === 0) {
        return res.status(404).json({ error: 'Donor not found' });
      }

      return res.status(200).json({ message: 'Donor deleted successfully' });
    }

    // Handle PUT request
    if (req.method === 'PUT') {
      const { callsign, name } = req.body;

      if (!callsign || !name) {
        return res.status(400).json({ error: 'Callsign and name are required.' });
      }

      // Update donor with new callsign and name
      const result = await pool.query(
        'UPDATE donors SET callsign = $1, name = $2 WHERE id = $3 RETURNING *',
        [callsign, name, id]
      );

      if (result.rowCount === 0) {
        return res.status(404).json({ error: 'Donor not found' });
      }

      return res.status(200).json(result.rows[0]);
    }

    // If method is not DELETE or PUT, return an error
    res.setHeader('Allow', ['DELETE', 'PUT']);
    res.status(405).end(`Method ${req.method} Not Allowed`);

  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}
