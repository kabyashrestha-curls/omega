export const config = {
    runtime: "nodejs",
  };
  
import { NextRequest, NextResponse } from 'next/server';
import { query } from '../../lib/dbs';
import crypto from 'crypto';

export const runtime = 'edge'; // Add this line to enable Edge runtime

const handler = async (req: NextRequest) => {
  try {
    const { phone } = await req.json();
    console.log('Received phone:', phone);

    if (!phone) return NextResponse.json({ error: 'Phone is required' }, { status: 400 });

    let user = await query('SELECT id, email FROM users WHERE phone = $1', [phone]);
    console.log('User found:', user.rows.length);

    if (user.rows.length === 0) {
      user = await query('INSERT INTO users (phone) VALUES ($1) RETURNING id, email', [phone]);
      console.log('New user created:', user.rows[0]);
    }

    const otp = crypto.randomInt(100000, 999999).toString();
    console.log('Generated OTP:', otp);

    await query('INSERT INTO otps (phone, otp, created_at) VALUES ($1, $2, NOW())', [phone, otp]);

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

    const textResponse = await response.text();
    console.log('Sparrow SMS response:', textResponse);

    let smsResponse;
    try {
      smsResponse = JSON.parse(textResponse);
    } catch (e) {
      console.error('Error parsing SMS response:', e);
    }

    if (response.ok) {
      if (smsResponse && smsResponse.response_code === 200) {
        return NextResponse.json({ success: true, message: smsResponse.response });
      } else {
        const errorMessage = smsResponse ? smsResponse.response : 'Unknown error';
        return NextResponse.json({ error: errorMessage }, { status: 403 });
      }
    } else {
      return NextResponse.json({ error: 'Failed to send OTP due to network issue' }, { status: 500 });
    }
  } catch (error) {
    console.error('Error in send-otp API:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};

export default handler;
