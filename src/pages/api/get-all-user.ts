import type { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../../utils/jwt';
import { query } from '../../lib/dbs';

export default async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = req.headers.authorization?.split(' ')[1]; // Extract token from Bearer scheme

  if (!token) {
    return res.status(401).json({ error: 'Authentication token is required' });
  }

  const decoded = verifyToken(token);

  if (!decoded || typeof decoded === 'string') {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  try {
    const result = await query(
      `SELECT id, email, name, ktmcoins, profile_image_url, phone, profession, bio FROM users ORDER BY name ASC`
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching all users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};
