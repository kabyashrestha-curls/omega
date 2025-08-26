import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/dbs';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

interface LoginResponse {
  token: string;
  email?: string;
  phone?: string;
  assignedProperties?: number;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<LoginResponse | { error: string }>
) {
  try {
    const { email, password, idToken, sessionToken } = req.body;

    let user: any;

    // -------------------
    // Google login flow
    // -------------------
    if (idToken) {
      const googlePayload = jwt.decode(idToken) as any;
      if (!googlePayload?.email) {
        return res.status(400).json({ error: 'Invalid Google token' });
      }

      const result = await query('SELECT * FROM users WHERE email = $1', [googlePayload.email]);
      user = result.rows[0];

      // Auto-register user if not found
      if (!user) {
        const insertRes = await query(
          `INSERT INTO users (email, verified, created_at, updated_at)
           VALUES ($1, true, NOW(), NOW()) RETURNING *`,
          [googlePayload.email]
        );
        user = insertRes.rows[0];
      }
    } 
    // -------------------
    // Email login flow
    // -------------------
    else if (email && password) {
      const result = await query('SELECT * FROM users WHERE email = $1', [email]);
      user = result.rows[0];

      if (!user) return res.status(401).json({ error: 'Invalid email or password' });

      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) return res.status(401).json({ error: 'Invalid email or password' });

      if (!user.verified) return res.status(403).json({ error: 'Email not verified' });
    } 
    else {
      return res.status(400).json({ error: 'Missing credentials' });
    }

    // -------------------
    // Generate JWT
    // -------------------
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });

    // -------------------
    // Assign guest properties to logged-in user
    // -------------------
    let assignedProperties: number = 0;
    if (sessionToken && user?.id) {
      const updateRes = await query(
        `UPDATE properties 
         SET user_id = $1, session_token = NULL
         WHERE session_token = $2`,
        [user.id, sessionToken]
      );
    
      // Coerce rowCount to number to satisfy TS
      assignedProperties = updateRes.rowCount || 0;
    
      console.log(`Reassigned ${assignedProperties} properties to user ${user.id}`);
    }
    

    // -------------------
    // Send response
    // -------------------
    res.status(200).json({ token, email: user.email, assignedProperties });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
}
