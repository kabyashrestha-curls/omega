import { NextApiRequest, NextApiResponse } from 'next'; 
import { query } from '../../lib/dbs';
import bcrypt from 'bcrypt';
import nodemailer from 'nodemailer';
import jwt from 'jsonwebtoken';
import { notifyAdmin } from '@/components/NotifyAdmin';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT ?? '', 10) || 465,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

// Helper to generate unique slug
function generateSlug(name: string, id: number) {
  return `${name.trim().toLowerCase().replace(/\s+/g, '-')}-${id}`;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { name, email, password, phone } = req.body;

  if (!name || !email || !password || !phone) {
    return res.status(400).json({ error: 'Name, email, password and phone are required' });
  }

  // normalize phone by removing non-digits
  const normalizedPhone = String(phone).replace(/\D+/g, '');
  if (!normalizedPhone) {
    return res.status(400).json({ error: 'Phone number is invalid' });
  }

  try {
    // Check if phone is already used by any account
    const existingPhoneResult = await query('SELECT * FROM users WHERE phone = $1', [normalizedPhone]);
    const phoneUser = existingPhoneResult.rows[0];

    if (phoneUser) {
      return res.status(409).json({ message: 'Phone number already registered' });
    }

    // Check if user with the given email already exists
    const existingUserResult = await query('SELECT * FROM users WHERE email = $1', [email]);
    const existingUser = existingUserResult.rows[0];

    if (existingUser) {
      if (!existingUser.verified) {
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

    // Generate temporary slug
const tempSlug = generateSlug(name, 0);

// Insert new user with temporary slug
const result = await query(
  'INSERT INTO users (name, email, password, verified, phone, slug) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, name, email, phone, slug',
  [name, email, hashedPassword, false, normalizedPhone, tempSlug]
);

const newUser = result.rows[0];

// Regenerate slug with actual user ID
const finalSlug = generateSlug(name, newUser.id);
await query('UPDATE users SET slug = $1 WHERE id = $2', [finalSlug, newUser.id]);
newUser.slug = finalSlug; // attach correct slug to returned object


    // Notify admin about new user
    await notifyAdmin(
      '🆕 New User Registered',
      `
Hello Admin,

A new user has just registered on the system. Here are the details:

----------------------------------------
User ID: ${newUser.id}
Name: ${newUser.name}
Email: ${newUser.email}
Phone: ${newUser.phone}
Registered At: ${new Date().toLocaleString()}
----------------------------------------

Best regards,
Omega Real Homes
`
    );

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
    // Postgres unique violation code
    // @ts-ignore
    if (error && (error.code === '23505' || error.code === 23505)) {
      return res.status(409).json({ error: 'Phone or email already registered' });
    }

    res.status(500).json({ error: 'User registration failed' });
  }
}
