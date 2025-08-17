import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/dbs';
import bcrypt from 'bcrypt';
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
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  try {
    // Check if user with the given email already exists
    const existingUserResult = await query('SELECT * FROM users WHERE email = $1', [email]);
    const existingUser = existingUserResult.rows[0];

    if (existingUser) {
      if (!existingUser.is_verified) {
        // If the user exists but hasn't verified their email, resend verification email
        const secretKey = process.env.JWT_SECRET || 'nabinkp';
        const verificationToken = jwt.sign({ email: existingUser.email }, secretKey, { expiresIn: '1h' });

        // Send verification email
        const mailOptions = {
          from: process.env.SMTP_USER,
          to: email,
          subject: 'Email Verification',
          text: `Hello ${existingUser.name},\n\nIt looks like you have already registered but haven't verified your email. Please verify your email by clicking the link: \nhttps://omegarealhomes.com/verify-email?token=${verificationToken}\n\nThank you!`,
        };
        await transporter.sendMail(mailOptions);

        return res.status(400).json({ message: 'User already registered, please verify your email' });
      } else {
        return res.status(400).json({ message: 'User already registered' });
      }
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user into the database
    const result = await query(
      'INSERT INTO users (name, email, password, verified) VALUES ($1, $2, $3, $4) RETURNING id, name, email',
      [name, email, hashedPassword, false]
    );
    const newUser = result.rows[0];

    // Create verification token
    const secretKey = process.env.JWT_SECRET || 'nabinkp';
    const verificationToken = jwt.sign({ email: newUser.email }, secretKey, { expiresIn: '1h' });

    // Send verification email to the newly registered user
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: email,
      subject: 'Email Verification',
      text: `Hello ${name},\n\nThank you for registering. Please verify your email by clicking the link: \nhttps://omegarealhomes.com/verify-email?token=${verificationToken}\n\nThank you!`,
    };
    await transporter.sendMail(mailOptions);

    // Return the new user's data
    res.status(201).json(newUser);
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ error: 'User registration failed' });
  }
}

