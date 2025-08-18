import type { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../../utils/jwt';
import { query } from '../../lib/dbs';
import bcrypt from 'bcrypt';
import multer from 'multer';
import path from 'path';
import fs from 'fs/promises';
import { v4 as uuidv4 } from 'uuid';

// Multer config
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fieldSize: 25 * 1024 * 1024, // 25MB
  },
});
const uploadMiddleware = upload.single('profilePicture');

interface NextApiRequestWithFile extends NextApiRequest {
  file?: Express.Multer.File;
}

export const config = {
  api: {
    bodyParser: false,
  },
};

// Run multer as middleware
const runMiddleware = (req: NextApiRequest, res: NextApiResponse, fn: any) => {
  return new Promise((resolve, reject) => {
    fn(req, res, (result: any) => {
      if (result instanceof Error) return reject(result);
      return resolve(result);
    });
  });
};

// === Validation helpers ===
function validateName(name: string) {
  return /^[a-zA-Z\s]{2,50}$/.test(name);
}

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone: string) {
  return /^\d{10}$/.test(phone);
}

function validateProfession(profession: string) {
  return profession.length <= 50;
}

function validateBio(bio: string) {
  return bio.length <= 500;
}

function validatePassword(password: string) {
  return password.length >= 6;
}

export default async function handler(req: NextApiRequestWithFile, res: NextApiResponse) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ error: 'Only PUT method is allowed' });
  }

  // === Authorization ===
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'Authorization header missing' });

  const token = authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Authentication token missing' });

  const decoded = verifyToken(token);
  if (!decoded || typeof decoded === 'string') return res.status(401).json({ error: 'Invalid or expired token' });

  const userId = decoded.userId;

  try {
    // Run multer to handle file
    await runMiddleware(req, res, uploadMiddleware);

    const { email, name, currentPassword, newPassword, phone, profession, bio } = req.body;

    // === Validation checks ===
    if (name && !validateName(name)) return res.status(400).json({ error: 'Name must be 2-50 letters and spaces only' });
    if (email && !validateEmail(email)) return res.status(400).json({ error: 'Invalid email format' });
    if (phone && !validatePhone(phone)) return res.status(400).json({ error: 'Phone must be exactly 10 digits' });
    if (profession && !validateProfession(profession)) return res.status(400).json({ error: 'Profession must be less than 50 characters' });
    if (bio && !validateBio(bio)) return res.status(400).json({ error: 'Bio must be less than 500 characters' });
    if (newPassword && !validatePassword(newPassword)) return res.status(400).json({ error: 'New password must be at least 6 characters' });

    const fieldsToUpdate: string[] = [];
    const queryParams: (string | number)[] = [];

    // === Email uniqueness check ===
    if (email) {
      const emailCheck = await query('SELECT id FROM users WHERE email = $1 AND id != $2', [email, userId]);
      if (emailCheck.rows.length > 0) return res.status(400).json({ error: 'Email already in use by another account' });
      fieldsToUpdate.push(`email = $${fieldsToUpdate.length + 1}`);
      queryParams.push(email);
    }

    // === Phone uniqueness check ===
    if (phone) {
      const phoneCheck = await query('SELECT id FROM users WHERE phone = $1 AND id != $2', [phone, userId]);
      if (phoneCheck.rows.length > 0) return res.status(400).json({ error: 'Phone number already in use by another account' });
      fieldsToUpdate.push(`phone = $${fieldsToUpdate.length + 1}`);
      queryParams.push(phone);
    }

    // === Other fields ===
    if (name) {
      fieldsToUpdate.push(`name = $${fieldsToUpdate.length + 1}`);
      queryParams.push(name);
    }

    if (profession) {
      fieldsToUpdate.push(`profession = $${fieldsToUpdate.length + 1}`);
      queryParams.push(profession);
    }

    if (bio) {
      fieldsToUpdate.push(`bio = $${fieldsToUpdate.length + 1}`);
      queryParams.push(bio);
    }

    // === Password update ===
    if (newPassword) {
      if (!currentPassword) return res.status(400).json({ error: 'Current password is required to change password' });

      const result = await query('SELECT password FROM users WHERE id = $1', [userId]);
      const user = result.rows[0];
      if (!user || !(await bcrypt.compare(currentPassword, user.password))) return res.status(401).json({ error: 'Current password is incorrect' });

      const hashedPassword = await bcrypt.hash(newPassword, 10);
      fieldsToUpdate.push(`password = $${fieldsToUpdate.length + 1}`);
      queryParams.push(hashedPassword);
    }

    // === Profile image upload ===
    if (req.file) {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(req.file.mimetype)) {
        return res.status(400).json({ error: 'Invalid file type. Only JPG, PNG, and WebP allowed' });
      }

      const fileExtension = path.extname(req.file.originalname).toLowerCase();
      const fileName = `${uuidv4()}${fileExtension}`;
      const filePath = path.join('/var/www/ktmguide/images', fileName);

      await fs.writeFile(filePath, new Uint8Array(req.file.buffer)); // Cast fixes TS error
      const imageUrl = `https://images.ktmguide.com.np/${fileName}`;
      fieldsToUpdate.push(`profile_image_url = $${fieldsToUpdate.length + 1}`);
      queryParams.push(imageUrl);
    }

    if (fieldsToUpdate.length === 0) return res.status(400).json({ error: 'No valid fields provided for update' });

    // === Update query ===
    queryParams.push(userId);
    const updateQuery = `
      UPDATE users
      SET ${fieldsToUpdate.join(', ')}
      WHERE id = $${queryParams.length}
      RETURNING id, email, name, phone, profession, bio, profile_image_url
    `;

    const updatedUser = await query(updateQuery, queryParams);

    return res.status(200).json({
      message: 'Profile updated successfully',
      user: updatedUser.rows[0],
    });

  } catch (error: any) {
    console.error('Error updating profile:', error);
    return res.status(500).json({ error: error.message || 'Internal server error' });
  }
}
