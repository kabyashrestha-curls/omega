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

// Utility function to generate slug from name
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')   // replace spaces/special chars with "-"
    .replace(/^-+|-+$/g, '');      // trim leading/trailing "-"
}

// Ensure slug is unique in DB
async function generateUniqueSlug(baseName: string): Promise<string> {
  let slug = generateSlug(baseName);
  let uniqueSlug = slug;
  let counter = 1;

  while (true) {
    const result = await query('SELECT 1 FROM users WHERE slug = $1', [uniqueSlug]);
    if (result.rows.length === 0) break; // slug is unique
    counter++;
    uniqueSlug = `${slug}-${counter}`;
  }

  return uniqueSlug;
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
      return res.status(401).json({ error: 'Invalid token' });
    }

    const { email, email_verified } = payload;
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    // Generate a random futuristic name
    const fallbackName = generateFuturisticName();

    // Check if the user exists
    let result = await query('SELECT * FROM users WHERE email = $1', [email]);
    let user = result.rows[0];

    if (!user) {
      console.log("User not found. Creating new user.");

      const slug = await generateUniqueSlug(fallbackName);

      result = await query(
        'INSERT INTO users (name, email, verified, slug) VALUES ($1, $2, $3, $4) RETURNING *',
        [fallbackName, email, email_verified || false, slug]
      );

      user = result.rows[0];
    }

    // JWT token
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });

    res.status(200).json({ token, email: user.email, slug: user.slug });
  } catch (error) {
    console.error("Error during Google login:", error);
    res.status(500).json({ error: 'Google login verification failed' });
  }
};
