import type { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.POSTGRES_URL,
});

// Validation helpers
function validateName(name: string) {
  return /^[a-zA-Z\s]{2,50}$/.test(name);
}

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone: string) {
  return /^\d{10}$/.test(phone);
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (req.method === 'GET') {
    try {
      const result = await pool.query('SELECT id, email, name, phone FROM users WHERE id = $1', [id]);
      const user = result.rows[0];
      if (user) res.status(200).json(user);
      else res.status(404).json({ message: 'User not found' });
    } catch {
      res.status(500).json({ message: 'Internal server error' });
    }
  } else if (req.method === 'PUT') {
    const { name, email, phone } = req.body;

    // Backend validation
    if (!validateName(name)) return res.status(400).json({ message: 'Name must be 2-50 letters.' });
    if (!validateEmail(email)) return res.status(400).json({ message: 'Invalid email format.' });
    if (phone && !validatePhone(phone)) return res.status(400).json({ message: 'Phone must be 10 digits.' });

    try {
      await pool.query(
        'UPDATE users SET name = $1, email = $2, phone = $3 WHERE id = $4',
        [name, email, phone || null, id]
      );
      res.status(200).json({ message: 'Profile updated successfully' });
    } catch {
      res.status(500).json({ message: 'Internal server error' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'PUT']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
