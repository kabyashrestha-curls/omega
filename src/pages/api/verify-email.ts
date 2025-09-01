import { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';
import { query } from '../../lib/dbs';
import nodemailer from 'nodemailer';

// Configure the email transporter using environment variables
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT ?? '', 10) || 465,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

const secretKey = process.env.JWT_SECRET || 'your_secret_key';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { token } = req.query;

  if (!token) {
    return res.status(400).json({ error: 'Token is required' });
  }

  try {
    const decoded = jwt.verify(token as string, secretKey) as { email: string };

    // Fetch user's information from the database
    const userResult = await query('SELECT name FROM users WHERE email = $1', [decoded.email]);

    if (userResult.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const userName = userResult.rows[0].name;

    // Update the user's record in the database to mark them as verified
    await query('UPDATE users SET verified = true WHERE email = $1', [decoded.email]);

    // Prepare welcome email options
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: decoded.email,
      subject: 'Welcome to Omega Real Homes',
      text: `Hello ${userName}!\n\nThank you for verifying your email address. We're glad to have you on board!\n\nBest regards,\nOmega Real Homes`,
      html: `<p>Hello ${userName}!</p><p>Thank you for verifying your email address. We're glad to have you on board!</p><p>Best regards,<br>Omega Real Homes</p>`,
    };

    // Send welcome email
    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: 'Email successfully verified and welcome email sent!' });
  } catch (error) {
    console.error('Email verification failed:', error);
    res.status(400).json({ error: 'Invalid or expired token' });
  }
}
