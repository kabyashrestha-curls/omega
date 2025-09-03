import type { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../utils/jwt';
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

  const userId = (decoded as any).userId;

  try {
    // Include new fields in the SELECT query
    const result = await query(
      `SELECT 
        id, email, name, ktmcoins, profile_image_url, phone, profession, bio, cover_image_url, youtube_url,
        province, district, municipality, ward_number
       FROM users WHERE id = $1`,
      [userId]
    );
    const user = result.rows[0];

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ error: 'Failed to fetch user data' });
  }
};
