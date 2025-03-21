import type { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg'; // Or any other database client

const pool = new Pool({
  connectionString: process.env.POSTGRES_URL, // Use the environment variable for connection string
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: 'QSL card ID is required.' });
  }

  try {
    // Handle DELETE request
    if (req.method === 'DELETE') {
      const result = await pool.query('DELETE FROM qsl_cards WHERE id = $1 RETURNING *', [id]);

      if (result.rowCount === 0) {
        return res.status(404).json({ error: 'QSL card not found' });
      }

      return res.status(200).json({ message: 'Deleted successfully' });
    }

    // Handle PUT request
    if (req.method === 'PUT') {
      const { callsign, image_url } = req.body;

      if (!callsign) {
        return res.status(400).json({ error: 'Callsign is required.' });
      }

      // Update QSL card with new callsign (and image if provided)
      const result = await pool.query(
        'UPDATE qsl_cards SET callsign = $1, image_url = $2 WHERE id = $3 RETURNING *',
        [callsign, image_url || null, id]
      );

      if (result.rowCount === 0) {
        return res.status(404).json({ error: 'QSL card not found' });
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
