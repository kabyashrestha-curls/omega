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

  // Send OTP via Sparrow SMS
  await fetch('http://api.sparrowsms.com/v2/sms/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      token: process.env.SPARROW_SMS_TOKEN!,
      from: process.env.SPARROW_SMS_FROM!,
      to: phone,
      text: `Your OTP is ${otp}`,
    }),
  });

  return NextResponse.json({ success: true, message: 'OTP sent successfully' });
}
