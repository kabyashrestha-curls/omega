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

  const { name, email, message, ownerId, listingSlug, listingTitle } = req.body;

  if (!name || !email || !message || !ownerId || !listingSlug || !listingTitle) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  try {
    const client = await pool.connect();
    const result = await client.query(
      'SELECT email, name FROM users WHERE id = $1 LIMIT 1',
      [ownerId]
    );
    client.release();

    if (result.rowCount === 0) {
      console.warn(`No user found with id: ${ownerId}`);
      return res.status(404).json({ success: false, message: `No user found with id ${ownerId}` });
    }

    const recipientEmail = result.rows[0].email;
    const recipientName = result.rows[0].name;

    console.log(`Sending email to: ${recipientName} <${recipientEmail}> for userId: ${ownerId}`);

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://omegarealhomes.com';
    const propertyUrl = `${siteUrl}/properties/${listingSlug}`;

    const mailOptions = {
      from: `"Omega Real Homes" <${process.env.SMTP_USER}>`,
      to: recipientEmail,
      cc: process.env.EMAIL || '',
      replyTo: email,
      subject: `New Message on Your Property Listing - Omega Real Homes`,
      html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Property Message</title>
      </head>
      <body style="margin:0; padding:0; font-family:Arial,sans-serif; background:#f5f5f5;">
        <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f5; padding:30px 0;">
          <tr>
            <td align="center">
              <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 2px 8px rgba(0,0,0,0.1);">
                
                <tr>
                  <td style="background:#1e40af; padding:20px; text-align:center;">
                    <h1 style="color:#ffffff; margin:0; font-size:24px;">Omega Real Homes</h1>
                  </td>
                </tr>

                <tr>
                  <td style="padding:30px; color:#333;">
                    <p>Hi <strong>${recipientName}</strong>,</p>
                    <p>You have received a <strong>new message</strong> regarding your property listing <strong>${listingTitle}</strong> on Omega Real Homes.</p>

                    <table width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0; border:1px solid #ddd; border-radius:5px;">
                      <tr>
                        <td style="padding:15px;">
                          <p><strong>From:</strong> ${name} &lt;${email}&gt;</p>
                          <p><strong>Message:</strong></p>
                          <p style="background:#f3f4f6; padding:10px; border-radius:5px;">${message}</p>
                        </td>
                      </tr>
                    </table>

                    <p style="text-align:center; margin:30px 0;">
                      <a href="${propertyUrl}" 
                         style="display:inline-block; padding:12px 25px; background:#1e40af; color:#fff; text-decoration:none; border-radius:5px; font-weight:bold;">
                         View Property
                      </a>
                    </p>

                    <p style="font-size:0.85em; color:#555;">This is an automated notification from Omega Real Homes. Please do not reply to this email directly.</p>
                  </td>
                </tr>

                <tr>
                  <td style="background:#f1f5f9; text-align:center; padding:15px; font-size:0.85em; color:#555;">
                    &copy; ${new Date().getFullYear()} Omega Real Homes. All rights reserved.
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info);

    return res.status(200).json({ success: true, info });

  } catch (error) {
    console.error('Email error:', error);
    return res.status(500).json({ success: false, error: (error as Error).message });
  }
};

export default handler;
