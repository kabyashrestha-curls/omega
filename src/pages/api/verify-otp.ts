import { NextRequest, NextResponse } from 'next/server';
import { query } from '../../lib/dbs';
import jwt from 'jsonwebtoken';

export async function POST(req: NextRequest) {
  try {
    const { phone, otp } = await req.json();

    if (!phone || !otp) {
      return NextResponse.json({ error: 'Phone and OTP are required' }, { status: 400 });
    }

    // Debugging: Log the phone and otp
    console.log(`Received OTP verification request for phone: ${phone}, OTP: ${otp}`);

    // Verify OTP
    const result = await query(
      'SELECT * FROM otps WHERE phone = $1 AND otp = $2 AND created_at >= NOW() - INTERVAL \'5 minutes\'',
      [phone, otp]
    );

    if (result.rows.length === 0) {
      console.error('Invalid or expired OTP');
      return NextResponse.json({ error: 'Invalid or expired OTP' }, { status: 400 });
    }

    // Debugging: Log OTP verification success
    console.log('OTP verified successfully for phone:', phone);

    // Delete OTP after successful verification
    await query('DELETE FROM otps WHERE phone = $1', [phone]);

    // Fetch user details
    const user = await query('SELECT id, email FROM users WHERE phone = $1', [phone]);

    if (user.rows.length === 0) {
      console.error('User not found for phone:', phone);
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const userId = user.rows[0].id;
    const email = user.rows[0].email || null;

    // Debugging: Log user details
    console.log('User found:', user.rows[0]);

    // Generate a JWT token
    const token = jwt.sign({ userId, phone, email }, process.env.JWT_SECRET!, { expiresIn: '7d' });

    // Debugging: Log token generation
    console.log('JWT token generated successfully');

    return NextResponse.json({ success: true, token, email });
  } catch (error) {
    // Log the error
    console.error('Error during OTP verification:', error);

    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
