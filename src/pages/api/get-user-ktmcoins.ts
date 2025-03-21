// pages/api/get-user-ktmcoins.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../../utils/jwt'; // Assuming you have a jwt utility
import { query } from '../../lib/db'; // Database connection utility

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = req.headers.authorization?.split(' ')[1]; // Extract token from Bearer scheme

  if (!token) {
    return res.status(401).json({ error: 'Authentication token is required' });
  }

  const decoded = verifyToken(token); // Verify JWT token

  if (!decoded || typeof decoded === 'string') {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  const userId = decoded.userId;

  try {
    const result = await query('SELECT ktmcoins FROM users WHERE id = $1', [userId]);
    const user = result.rows[0];

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({ ktmcoins: user.ktmcoins });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch Ktmcoins' });
  }
}
