import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT ?? '', 10) || 465,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { name, email, message, recipientSlug } = req.body;

  if (!name || !email || !message || !recipientSlug) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  try {
    const client = await pool.connect();
    const result = await client.query(
      'SELECT email FROM users WHERE slug = $1 LIMIT 1',
      [recipientSlug]
    );
    client.release();

    const recipientEmail = result.rows[0]?.email;
    if (!recipientEmail) {
      return res.status(400).json({ success: false, message: 'Recipient email not found' });
    }

    const mailOptions = {
      from: process.env.SMTP_USER,   // must be your verified SMTP email
      to: recipientEmail,
      cc: process.env.EMAIL,          // optional system email
      replyTo: email,                 // reply goes to the visitor
      subject: `Contact Form Submission from ${name}`,
      text: message,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info);
    return res.status(200).json({ success: true, info });

  } catch (error) {
    console.error('Email error:', error);
    return res.status(500).json({ success: false, error: (error as Error).message });
  }
};

export default handler;
