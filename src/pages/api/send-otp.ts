import { NextRequest, NextResponse } from 'next/server';
import { query } from '../../lib/dbs';
import crypto from 'crypto';

const handler = async (req: NextRequest) => {
  try {
    // Read the phone number from the request body
    const { phone } = await req.json();
    console.log('Received phone:', phone); // Log the phone number

    if (!phone) return NextResponse.json({ error: 'Phone is required' }, { status: 400 });

    // Check if the user exists in the database
    let user = await query('SELECT id, email FROM users WHERE phone = $1', [phone]);
    console.log('User found:', user.rows.length);

    if (user.rows.length === 0) {
      // Register a new user with only the phone number
      user = await query('INSERT INTO users (phone) VALUES ($1) RETURNING id, email', [phone]);
      console.log('New user created:', user.rows[0]);
    }

    // Generate a random 6-digit OTP
    const otp = crypto.randomInt(100000, 999999).toString();
    console.log('Generated OTP:', otp);

    // Store OTP in the database
    await query('INSERT INTO otps (phone, otp, created_at) VALUES ($1, $2, NOW())', [phone, otp]);

    // Send OTP via Sparrow SMS (use the correct endpoint and parameters)
    const response = await fetch('http://api.sparrowsms.com/v2/sms/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        token: process.env.SPARROW_SMS_TOKEN!,
        from: process.env.SPARROW_SMS_FROM!,
        to: phone,
        text: `Your OTP is ${otp}`,
      }),
    });

    // Check if the response is successful
    if (!response.ok) {
      throw new Error(`Failed to send OTP: ${response.statusText}`);
    }

    // Parse the SMS API response
    const smsResponse = await response.json();
    console.log('Sparrow SMS response:', smsResponse);

    return NextResponse.json({ success: true, message: 'OTP sent successfully' });

  } catch (error) {
    // Log any errors and return an appropriate response
    console.error('Error in send-otp API:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};

export default handler;
