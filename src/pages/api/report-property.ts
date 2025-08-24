import { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    const { propertyId, propertyTitle, name, email, message } = req.body;

    if (!propertyId || !propertyTitle || !name || !email || !message) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        // Create transporter using your existing SMTP settings
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: parseInt(process.env.SMTP_PORT || '465'),
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASSWORD,
            },
        });

        // Email content
        const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">🚨 Property Report Received</h1>
        </div>
        
        <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
          <h2 style="color: #333; margin-top: 0;">Report Details</h2>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #dc3545;">
            <h3 style="color: #dc3545; margin-top: 0;">Reported Property</h3>
            <p><strong>Property ID:</strong> #${propertyId}</p>
            <p><strong>Property Title:</strong> ${propertyTitle}</p>
            <p><strong>Property URL:</strong> <a href="https://omegarealhomes.com/properties/${propertyId}">View Property</a></p>
          </div>

          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #007bff;">
            <h3 style="color: #007bff; margin-top: 0;">Reporter Information</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          </div>

          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #28a745;">
            <h3 style="color: #28a745; margin-top: 0;">Report Message</h3>
            <div style="background: #f1f3f4; padding: 15px; border-radius: 5px; font-style: italic;">
              "${message}"
            </div>
          </div>

          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #dee2e6;">
            <p style="color: #6c757d; font-size: 14px;">
              This report was submitted on ${new Date().toLocaleString()}
            </p>
            <p style="color: #6c757d; font-size: 12px;">
              Please review this report and take appropriate action if necessary.
            </p>
          </div>
        </div>
      </div>
    `;

        // Send email to admin
        await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: 'system@curllabs.com',
            subject: `🚨 Property Report - ${propertyTitle} (ID: ${propertyId})`,
            html: htmlContent,
        });

        res.status(200).json({
            message: 'Report submitted successfully',
            success: true
        });

    } catch (error) {
        console.error('Error sending report email:', error);
        res.status(500).json({
            message: 'Failed to submit report',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
}
