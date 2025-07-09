// pages/api/get-my-property/[id].ts
import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';
import { verify } from 'jsonwebtoken';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (!id || Array.isArray(id)) {
    return res.status(400).json({ error: 'Invalid property ID' });
  }

  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  let userId: number;
  try {
    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    userId = decoded.userId;
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }

  try {
    const { rows } = await pool.query(
      'SELECT * FROM properties WHERE id = $1 AND user_id = $2',
      [id, userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Property not found or access denied' });
    }

    res.status(200).json(rows[0]);
  } catch (error) {
    console.error('Error fetching private property:', error);
    res.status(500).json({ error: 'Server error' });
  }
}
