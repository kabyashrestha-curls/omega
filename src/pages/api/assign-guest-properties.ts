import type { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Helper to verify JWT and get user ID
const getUserFromToken = (token: string) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number };
    return decoded.userId;
  } catch {
    return null;
  }
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'Unauthorized' });

  const token = authHeader.split(' ')[1];
  const userId = getUserFromToken(token);
  if (!userId) return res.status(401).json({ message: 'Invalid token' });

  const { sessionToken } = req.body;
  if (!sessionToken) return res.status(400).json({ message: 'Session token is required' });

  try {
    console.log('Assigning guest properties for sessionToken:', sessionToken);

    // Select both draft and pending guest properties
    const guestPropertiesResult = await pool.query(
      'SELECT id FROM properties WHERE session_token = $1 AND status = ANY($2::text[])',
      [sessionToken, ['draft', 'pending']]
    );

    const guestProperties = guestPropertiesResult.rows;
    console.log('Guest properties found:', guestProperties);

    if (guestProperties.length === 0) {
      return res.status(200).json({ message: 'No guest properties found', count: 0 });
    }

    // Update each guest property to assign to logged-in user
    const updatePromises = guestProperties.map((prop) =>
      pool.query(
        'UPDATE properties SET user_id = $1, session_token = NULL, status = $2 WHERE id = $3',
        [userId, 'active', prop.id]
      )
    );

    await Promise.all(updatePromises);

    console.log(`Assigned ${guestProperties.length} guest properties to user ${userId}`);

    res.status(200).json({ message: 'Guest properties assigned', count: guestProperties.length });
  } catch (err) {
    console.error('Error assigning guest properties:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
}
