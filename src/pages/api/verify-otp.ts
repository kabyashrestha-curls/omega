import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/dbs';
import jwt from 'jsonwebtoken';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    try {
      const body = req.body; // Directly access the body
      const { phone, otp } = body;

      if (!phone || !otp) {
        return res.status(400).json({ error: 'Phone and OTP are required' });
      }

      // Verify OTP
      const result = await query(
        'SELECT * FROM otps WHERE phone = $1 AND otp = $2 AND created_at >= NOW() - INTERVAL \'5 minutes\'',
        [phone, otp]
      );

      if (result.rows.length === 0) {
        return res.status(400).json({ error: 'Invalid or expired OTP' });
      }

      // Delete OTP after successful verification
      await query('DELETE FROM otps WHERE phone = $1', [phone]);

      // Fetch user details
      const user = await query('SELECT id, email FROM users WHERE phone = $1', [phone]);

      if (user.rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }

      const userId = user.rows[0].id;
      const email = user.rows[0].email || null;

      // Generate a JWT token
      const token = jwt.sign({ userId, phone, email }, process.env.JWT_SECRET!, { expiresIn: '7d' });

      return res.status(200).json({ success: true, token, email });
    } catch (error) {
      console.error('Error during OTP verification:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  } else {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
}
