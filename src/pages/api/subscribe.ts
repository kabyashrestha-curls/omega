import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/dbs'; // Using the query utility
import nodemailer from 'nodemailer'; // Import nodemailer
import jwt from 'jsonwebtoken'; // Import jsonwebtoken to create a token

interface SubscriptionResponse {
  success: boolean;
  message: string;
  resendLink?: string;
}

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

const sendVerificationEmail = async (email: string, token: string) => {
  const verificationUrl = `${process.env.BASE_URL}/verify-email-newsletter?token=${token}`;
  const mailOptions = {
    from: process.env.SMTP_USER,
    to: email,
    subject: 'Verify Your Subscription',
    html: `<p>Please click the following link to verify your email address:</p><a href="${verificationUrl}">Verify Email</a>`,
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending verification email:', error);
  }
};

export default async function subscribe(
  req: NextApiRequest,
  res: NextApiResponse<SubscriptionResponse>
) {
  if (req.method === 'POST') {
    const { email }: { email: string } = req.body;

    // Validate email format
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format',
      });
    }

    try {
      // Check if email exists and is pending verification
      const existingSubscriber = await query(
        'SELECT * FROM subscribers WHERE email = $1',
        [email]
      );

      if (existingSubscriber.rows.length > 0) {
        const subscriber = existingSubscriber.rows[0];

        if (!subscriber.verified) {
          // Email is pending verification, resend the verification email
          // Generate a new verification token
          const token = jwt.sign({ email }, secretKey, { expiresIn: '1d' });

          // Send the verification email again
          await sendVerificationEmail(email, token);

          return res.status(200).json({
            success: true,
            message: 'Verification email has been sent again. Please check your inbox.',
          });
        }

        return res.status(400).json({
          success: false,
          message: 'Email already subscribed',
        });
      }

      // Insert the new subscriber into the database (without verification)
      await query('INSERT INTO subscribers (email) VALUES ($1)', [email]);

      // Generate a verification token
      const token = jwt.sign({ email }, secretKey, { expiresIn: '1d' });

      // Send the verification email
      await sendVerificationEmail(email, token);

      return res.status(200).json({
        success: true,
        message: 'Subscribed successfully. Please check your email for verification.',
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: 'Error subscribing email',
      });
    }
  } else {
    return res.status(405).json({
      success: false,
      message: 'Method Not Allowed',
    });
  }
}
