import { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';
import { query } from '../../lib/dbs';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT ?? '', 10) || 465,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

const secretKey = process.env.JWT_SECRET || 'nabinkp';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { token } = req.query;

  if (!token) {
    return res.status(400).json({ error: 'Token is required' });
  }

  try {
    console.log('Verifying token:', token);
    const decoded = jwt.verify(token as string, secretKey) as { email: string };

    // Check if the subscriber exists in the database
    const subscriberResult = await query(
      'SELECT email FROM subscribers WHERE email = $1',
      [decoded.email]
    );

    if (subscriberResult.rowCount === 0) {
      return res.status(404).json({ error: 'Subscriber not found' });
    }

    // Update the subscriber's verified status
    await query('UPDATE subscribers SET verified = true WHERE email = $1', [decoded.email]);

    // Send confirmation email
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: decoded.email,
      subject: 'Subscription Verified',
      html: `<p>Thank you for verifying your email address. You're now subscribed to our newsletter!</p>`,
    };

    await transporter.sendMail(mailOptions);

    // Successful response
    res.status(200).json({ success: true, message: 'Verification successful' });

  } catch (error) {
    console.error('Error during verification:', error);
    return res.status(400).json({ error: 'Invalid or expired token' });
  }
}
