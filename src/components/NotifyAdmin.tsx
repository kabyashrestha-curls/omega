// src/components/NotifyAdmin.ts
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export async function notifyAdmin(subject: string, text: string) {
  const adminEmail = process.env.SMTP_USER;
  if (!adminEmail) {
    console.error('ADMIN_EMAIL is not set in .env');
    return;
  }

  const mailOptions = {
    from: process.env.SMTP_USER,
  to: adminEmail,
  // send a copy to system@curllabs.com for auditing
  cc: 'system@curllabs.com',
    subject,
    text,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Admin notified: ${subject}`);
  } catch (err) {
    console.error('Error sending admin notification:', err);
  }
}
