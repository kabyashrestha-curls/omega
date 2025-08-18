import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/dbs';
import nodemailer from 'nodemailer';
import jwt from 'jsonwebtoken';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT ?? '', 10) || 465,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  try {
    const user = await query('SELECT * FROM users WHERE email = $1', [email]);

    if (user.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const secretKey = process.env.JWT_SECRET || 'nabinkp';
    const token = jwt.sign({ email }, secretKey, { expiresIn: '1h' });

    const mailOptions = {
      from: process.env.SMTP_USER,
      to: email,
      subject: 'Password Reset Request',
      text: `To reset your password, click the link: https://omegarealhomes.com/reset-password?token=${token}\n\nThank you!`,
    };
    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: 'Password reset link sent' });
  } catch (error) {
    console.error('Error sending password reset link:', error);
    res.status(500).json({ error: 'Failed to send password reset link' });
  }
}
