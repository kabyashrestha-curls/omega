import type { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import { query } from '../../lib/dbs';

const secretKey = process.env.JWT_SECRET || 'your_secret_key';

// Create nodemailer transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST, // Your SMTP host
  port: parseInt(process.env.SMTP_PORT ?? '', 10) || 465, // Your SMTP port
  secure: process.env.SMTP_SECURE === 'true', // True for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER, // Your SMTP username
    pass: process.env.SMTP_PASSWORD, // Your SMTP password
  },
});

// Handler for resending verification email
const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === 'POST') {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    try {
      // Retrieve user from the database
      const result = await query('SELECT * FROM users WHERE email = $1', [email]);
      const user = result.rows[0];

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      if (user.verified) {
        return res.status(400).json({ error: 'User is already verified' });
      }

      // Generate a verification token
      const verificationToken = jwt.sign(
        { email: user.email },
        secretKey,
        { expiresIn: '1h' } // Token expires in 1 hour
      );

      // Construct the verification email
      const mailOptions = {
        from: process.env.SMTP_USER, // Sender address
        to: user.email, // Recipient address
        subject: 'Verify Your Email',
        text: `Please verify your email by clicking the link: ${process.env.BASE_URL}/verify-email?token=${verificationToken}`,
      };

      // Send the verification email
      await transporter.sendMail(mailOptions);

      res.status(200).json({ message: 'Verification email sent' });
    } catch (error) {
      console.error('Failed to resend verification email:', error);
      res.status(500).json({ error: 'Failed to resend verification email' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
};

export default handler;
