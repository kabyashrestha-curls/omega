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
  const { idToken } = req.body;
  console.log("Received idToken:", idToken);

  try {
    // Verifying the ID token with Google
    const ticket = await client.verifyIdToken({
      idToken,
      audience: '1074808866443-6370cn0a4vugv0b23gnotee2l6et7jt1.apps.googleusercontent.com',
    });
    console.log("Ticket received from Google:", ticket);

    // Extracting the payload
    const payload = ticket.getPayload();
    console.log("Payload extracted:", payload);

    if (!payload) {
      console.log("Payload is null, returning 401.");
      return res.status(401).json({ error: 'Invalid token' });
    }

    // Extract necessary fields from the payload
    const { email, email_verified } = payload;
    console.log("User email from payload:", email);

    if (!email) {
      console.log("Email is missing in the payload, returning 400.");
      return res.status(400).json({ error: 'Email is required' });
    }

    // Generate a random futuristic name
    const fallbackName = generateFuturisticName();
    console.log("Generated fallback name:", fallbackName);

    // Check if the user exists in the database
    let result = await query('SELECT * FROM users WHERE email = $1', [email]);
    console.log("Database query result for existing user:", result.rows);

    let user = result.rows[0];

    if (!user) {
      // Creating a new user if not already in the database
      console.log("User not found in database. Creating new user.");
      result = await query(
        'INSERT INTO users (name, email, verified) VALUES ($1, $2, $3) RETURNING *',
        [fallbackName, email, email_verified || false]
      );
      console.log("New user created:", result.rows);
      user = result.rows[0];
    }

    // Generating JWT token for the user
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });
    console.log("JWT token generated for user:", token);

    res.status(200).json({ token, email: user.email });
  } catch (error) {
    console.error("Error during Google login:", error);
    res.status(500).json({ error: 'Google login verification failed' });
  }
};
