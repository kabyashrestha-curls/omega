import { OAuth2Client } from 'google-auth-library';
import { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';
import { query } from '../../../lib/dbs';

const client = new OAuth2Client('1074808866443-6370cn0a4vugv0b23gnotee2l6et7jt1.apps.googleusercontent.com');

// Utility function to generate a random futuristic name
function generateFuturisticName(): string {
  const prefixes = ['Nova', 'Stellar', 'Astral', 'Cypher', 'Neo', 'Galactic', 'Quantum', 'Lunar', 'Solaris'];
  const suffixes = ['on', 'ion', 'is', 'ara', 'eus', 'ex', 'ar', 'yn', 'or', 'ix'];
  const middle = ['ther', 'trix', 'xen', 'vyn', 'lux', 'rad', 'syn', 'phyr'];

  const random = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

  return `${random(prefixes)}${random(middle)}${random(suffixes)}`;
}

export default async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }

  const { idToken } = req.body;

  // Basic validation for idToken
  if (!idToken || typeof idToken !== 'string') {
    return res.status(400).json({ error: 'ID token is required and must be a string' });
  }

  try {
    // Verifying the ID token with Google
    const ticket = await client.verifyIdToken({
      idToken,
      audience: '1074808866443-6370cn0a4vugv0b23gnotee2l6et7jt1.apps.googleusercontent.com',
    });

    const payload = ticket.getPayload();
    if (!payload) {
      return res.status(401).json({ error: 'Invalid token payload' });
    }

    const { email, email_verified } = payload;

    // Validate email
    if (!email || typeof email !== 'string') {
      return res.status(400).json({ error: 'Valid email is required in token' });
    }

    // Optional: check if email is verified
    if (!email_verified) {
      return res.status(403).json({ error: 'Email is not verified by Google' });
    }

    // Generate a fallback name if needed
    const fallbackName = generateFuturisticName();

    // Check if the user exists
    let result = await query('SELECT * FROM users WHERE email = $1', [email]);
    let user = result.rows[0];

    if (!user) {
      // Create new user
      result = await query(
        'INSERT INTO users (name, email, verified) VALUES ($1, $2, $3) RETURNING *',
        [fallbackName, email, email_verified]
      );
      user = result.rows[0];
    }

    // Generate JWT
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });

    return res.status(200).json({ token, email: user.email });

  } catch (error: any) {
    console.error('Error during Google login:', error);

    // Check if error is from Google token verification
    if (error?.message?.includes('Invalid token')) {
      return res.status(401).json({ error: 'Google token is invalid or expired' });
    }

    return res.status(500).json({ error: 'Google login verification failed' });
  }
};
