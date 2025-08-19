import { NextRequest, NextResponse } from 'next/server';
import { query } from '../../../../lib/db';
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

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { token, password } = body;

        if (!token || !password) {
            return NextResponse.json(
                { error: 'Token and new password are required' },
                { status: 400 }
            );
        }

        const secretKey = process.env.JWT_SECRET || 'nabinkp';
        let decoded: any;

        try {
            decoded = jwt.verify(token, secretKey);
        } catch (jwtError) {
            return NextResponse.json(
                { error: 'Invalid or expired token' },
                { status: 401 }
            );
        }

        // Ensure the user exists before updating the password
        const userCheck = await query('SELECT email FROM users WHERE email = $1', [decoded.email]);

        if (userCheck.rowCount === 0) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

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

        return NextResponse.json(
            { message: 'Password reset successfully and email sent' },
            { status: 200 }
        );

    } catch (error) {
        console.error('Error resetting password:', error);
        return NextResponse.json(
            { error: 'Failed to reset password' },
            { status: 500 }
        );
    }
}
