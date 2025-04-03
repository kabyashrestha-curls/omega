import { NextRequest, NextResponse } from 'next/server';
import { query } from '../../lib/dbs';
import jwt from 'jsonwebtoken';

export default async function handler(req: NextRequest) {
  if (req.method === 'POST') {
    try {
      const { phone, otp } = await req.json();

      if (!phone || !otp) {
        return NextResponse.json({ error: 'Phone and OTP are required' }, { status: 400 });
      }

      // Verify OTP
      const result = await query(
        'SELECT * FROM otps WHERE phone = $1 AND otp = $2 AND created_at >= NOW() - INTERVAL \'5 minutes\'',
        [phone, otp]
      );

      if (result.rows.length === 0) {
        return NextResponse.json({ error: 'Invalid or expired OTP' }, { status: 400 });
      }

      // Delete OTP after successful verification
      await query('DELETE FROM otps WHERE phone = $1', [phone]);

      // Fetch user details
      const user = await query('SELECT id, email FROM users WHERE phone = $1', [phone]);

      if (user.rows.length === 0) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }

      const userId = user.rows[0].id;
      const email = user.rows[0].email || null;

      // Generate a JWT token
      const token = jwt.sign({ userId, phone, email }, process.env.JWT_SECRET!, { expiresIn: '7d' });

      return NextResponse.json({ success: true, token, email });
    } catch (error) {
      console.error('Error during OTP verification:', error);
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  } else {
    return NextResponse.json({ error: 'Method Not Allowed' }, { status: 405 });
  }
}
