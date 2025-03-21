import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/dbs';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  console.log('Login attempt with email:', email);

  try {
    // Execute query to fetch the user by email
    const result = await query('SELECT * FROM users WHERE email = $1', [email]);
    console.log('Query result:', result); // Log the full query result
    const user = result.rows[0];

    if (!user) {
      console.log('No user found for email:', email);
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    console.log('User found:', user);

    // Compare the password with the hashed password stored in DB
    const passwordMatch = await bcrypt.compare(password, user.password);
    console.log('Password match:', passwordMatch); // Log whether the password matches or not

    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Check if the user's email is verified
    console.log('User verified:', user.verified);

    if (!user.verified) {
      return res.status(403).json({ error: 'Email not verified' });
    }

    // Generate JWT token
    console.log('Generating JWT token for user id:', user.id);

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, {
      expiresIn: '1h', // Token valid for 1 hour
    });

    // Log the JWT token creation (be careful not to log sensitive information in production)
    console.log('JWT token generated:', token);

    // Return the token and email
    res.status(200).json({ token, email: user.email });
  } catch (error) {
    console.error('Error during login:', error); // Log the full error
    res.status(500).json({ error: 'User login failed' });
  }
};
