import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../lib/dbs';
import jwt from 'jsonwebtoken';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (req.method !== 'PATCH') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = authHeader.split(' ')[1];
  let decoded: any;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET!);
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }

  const { status } = req.body;
  if (!['draft', 'active'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  try {
    const result = await query(
      'UPDATE properties SET status = $1 WHERE id = $2 AND user_id = $3 RETURNING *',
      [status, id, decoded.userId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Property not found or unauthorized' });
    }

    res.status(200).json({ message: 'Status updated', property: result.rows[0] });
  } catch (error) {
    console.error('Error updating property status:', error);
    res.status(500).json({ error: 'Failed to update status' });
  }
}
