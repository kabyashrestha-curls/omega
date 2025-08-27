// pages/api/delete-user.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../utils/jwt';
import { query } from '../../lib/dbs';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'DELETE') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Authentication token is required' });

  const decoded = verifyToken(token);
  if (!decoded || typeof decoded === 'string') {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  // Correct field from your token
  const userId = decoded.userId;
  if (!userId) return res.status(400).json({ error: 'User ID missing in token' });

  try {
    await query('DELETE FROM users WHERE id = $1', [userId]);
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error('Delete error:', err);
    res.status(500).json({ error: 'Failed to delete user' });
  }
}
