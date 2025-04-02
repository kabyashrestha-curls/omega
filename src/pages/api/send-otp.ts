import { NextRequest, NextResponse } from 'next/server';
import { query } from '../../lib/dbs';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  const { phone } = await req.json();
  if (!phone) return NextResponse.json({ error: 'Phone is required' }, { status: 400 });

  // Check if the user exists
  let user = await query('SELECT id, email FROM users WHERE phone = $1', [phone]);
  
  if (user.rows.length === 0) {
    // Register a new user with only phone number
    user = await query('INSERT INTO users (phone) VALUES ($1) RETURNING id, email', [phone]);
  }

  // Generate a random 6-digit OTP
  const otp = crypto.randomInt(100000, 999999).toString();

  // Store OTP in the database
  await query('INSERT INTO otps (phone, otp, created_at) VALUES ($1, $2, NOW())', [phone, otp]);

  try {
    // Send OTP via Sparrow SMS
    const formData = new FormData();
    formData.append('token', process.env.SPARROW_SMS_TOKEN!);
    formData.append('from', process.env.SPARROW_SMS_FROM!);
    formData.append('to', phone);
    formData.append('text', `Your OTP is ${otp}`);

    const response = await fetch('http://api.sparrowsms.com/v2/sms/', {
      method: 'POST',
      body: formData, // Use FormData for multipart/form-data
    });

    if (!response.ok) {
      throw new Error('Failed to send OTP');
    }

    return NextResponse.json({ success: true, message: 'OTP sent successfully' });

  } catch (error) {
    console.error("Error sending OTP via Sparrow SMS:", error);
    return NextResponse.json({ error: 'Failed to send OTP' }, { status: 500 });
  }
}
