// pages/api/contact.ts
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
      'SELECT email, name FROM users WHERE slug = $1 LIMIT 1',
      [recipientSlug]
    );
    client.release();

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const recipientEmail = result.rows[0].email;
    const recipientName = result.rows[0].name;

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://omegarealhomes.com';

    const mailOptions = {
      from: `"Omega Real Homes" <${process.env.SMTP_USER}>`,
      to: recipientEmail,
      replyTo: email,
      subject: `New Message from ${name} on your Profile`,
      html: `
        <div style="font-family:Arial,sans-serif; background:#f5f5f5; padding:30px;">
          <div style="max-width:600px; margin:auto; background:#fff; padding:20px; border-radius:8px;">
            <h2 style="color:#1e40af;">Omega Real Homes</h2>
            <p>Hi <strong>${recipientName}</strong>,</p>
            <p>You have received a new message regarding your profile:</p>
            <p><strong>From:</strong> ${name} &lt;${email}&gt;</p>
            <p><strong>Message:</strong></p>
            <div style="background:#f3f4f6; padding:10px; border-radius:5px;">${message}</div>
            <p style="margin-top:20px;">Visit your profile: <a href="${siteUrl}/profiles/${recipientSlug}" style="color:#1e40af;">View Profile</a></p>
            <p style="font-size:0.85em; color:#555;">This is an automated notification. Please do not reply to this email directly.</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: (error as Error).message });
  }
};

export default handler;
