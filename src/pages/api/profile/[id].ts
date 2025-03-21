// pages/api/profile/[id].ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg'; // Or any other database client

const pool = new Pool({
  connectionString: process.env.POSTGRES_URL,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (req.method === 'GET') {
    try {
      const result = await pool.query('SELECT id, email, name FROM users WHERE id = $1', [id]);
      const user = result.rows[0];
      if (user) {
        res.status(200).json(user);
      } else {
        res.status(404).json({ message: 'User not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Internal server error' });
    }
  } else if (req.method === 'PUT') {
    const { name, email } = req.body;
    try {
      await pool.query(
        'UPDATE users SET name = $1, email = $2 WHERE id = $3',
        [name, email, id]
      );
      res.status(200).json({ message: 'Profile updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Internal server error' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'PUT']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
