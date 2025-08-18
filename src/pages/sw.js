import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db';
import nodemailer from 'nodemailer';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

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

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { token, password } = req.body;

    if (!token || !password) {
        return res.status(400).json({ error: 'Token and new password are required' });
    }

    try {
        const secretKey = process.env.JWT_SECRET || 'nabinkp';
        const decoded: any = jwt.verify(token, secretKey); // Verify the token

        // Ensure the user exists before updating the password
        const userCheck = await query('SELECT email FROM users WHERE email = $1', [decoded.email]);

        if (userCheck.rowCount === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        const hashedPassword = await bcrypt.hash(password, 10); // Hash the new password

        // Update the password in the database
        await query('UPDATE users SET password = $1 WHERE email = $2', [hashedPassword, decoded.email]);

        // Send email notification after password change
        const mailOptions = {
            from: process.env.SMTP_USER,
            to: decoded.email,
            subject: 'Password Changed Successfully',
            text: `Your password has been updated successfully. If you did not initiate this request, please contact support immediately.`,
            html: `<p>Your password has been updated successfully.</p><p>If you did not initiate this request, please contact support immediately.</p>`,
        };

        await transporter.sendMail(mailOptions);

        // Return success response
        res.status(200).json({ message: 'Password reset successfully and email sent' });
    } catch (error) {
        console.error('Error resetting password:', error);
        // Check for specific JWT errors
        if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({ error: 'Invalid or expired token' });
        }
        res.status(500).json({ error: 'Failed to reset password' });
    }
}
