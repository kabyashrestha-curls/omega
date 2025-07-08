import type { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../../utils/jwt';
import { query } from '../../lib/dbs';
import bcrypt from 'bcrypt';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

import { v4 as uuidv4 } from 'uuid';

// Configure multer to handle file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fieldSize: 25 * 1024 * 1024, // 25MB field size limit
  },
});
const uploadMiddleware = upload.single('profilePicture'); // Expect the file to be named "profilePicture"

// Extend NextApiRequest type to include file property
interface NextApiRequestWithFile extends NextApiRequest {
  file: Express.Multer.File;
}

export const config = {
  api: {
    bodyParser: false, // Disable default body parser to allow multer to handle FormData
  },
};

const runMiddleware = (req: NextApiRequest, res: NextApiResponse, fn: any) => {
  return new Promise((resolve, reject) => {
    fn(req, res, (result: any) => {
      if (result instanceof Error) {
        return reject(result);
      }
      return resolve(result);
    });
  });
};

export default async function handler(req: NextApiRequestWithFile, res: NextApiResponse) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'Authorization header is required' });
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Authentication token is required' });
  }

  const decoded = verifyToken(token);

  if (!decoded || typeof decoded === 'string') {
    console.log('Token verification failed:', decoded);
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  const userId = decoded.userId;

  try {
    // Run multer middleware to handle file upload
    await runMiddleware(req, res, uploadMiddleware);

    // Extract other fields from the request body
    const { email, name, currentPassword, newPassword, phone, profession, bio } = req.body;
    const fieldsToUpdate: string[] = [];
    const queryParams: (string | number)[] = [];

    // Check for email
    if (email) {
      fieldsToUpdate.push(`email = $${fieldsToUpdate.length + 1}`);
      queryParams.push(email);
    }

    // Check for name
    if (name) {
      fieldsToUpdate.push(`name = $${fieldsToUpdate.length + 1}`);
      queryParams.push(name);
    }

     // Check for phone
     if (phone) {
      fieldsToUpdate.push(`phone = $${fieldsToUpdate.length + 1}`);
      queryParams.push(phone);
    }

    if (profession) {
      fieldsToUpdate.push(`profession = $${fieldsToUpdate.length + 1}`);
      queryParams.push(profession);
    }
    
    if (bio) {
      fieldsToUpdate.push(`bio = $${fieldsToUpdate.length + 1}`);
      queryParams.push(bio);
    }
    

    // Handle password change
    if (newPassword) {
      if (!currentPassword) {
        return res.status(401).json({ error: 'Current password is required to set a new password' });
      }

      const result = await query('SELECT password FROM users WHERE id = $1', [userId]);
      const user = result.rows[0];

      if (!user || !(await bcrypt.compare(currentPassword, user.password))) {
        return res.status(401).json({ error: 'Current password is incorrect' });
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);
      fieldsToUpdate.push(`password = $${fieldsToUpdate.length + 1}`);
      queryParams.push(hashedPassword);
    }

    // Handle file upload if present
    if (req.file) {
      const fileExtension = path.extname(req.file.originalname); // Get the file extension
      const fileName = `${uuidv4()}${fileExtension}`; // Generate a unique file name
      const filePath = path.join('/var/www/ktmguide/images', fileName);
      console.log('Saving file to:', filePath);
    
      // Convert Buffer to Uint8Array explicitly for fs.writeFileSync
      fs.writeFileSync(filePath, new Uint8Array(req.file.buffer));  // Cast Buffer to Uint8Array

      // Create the full URL for the uploaded image
      const imageUrl = `https://images.ktmguide.com.np/${fileName}`; // Full URL

      fieldsToUpdate.push(`profile_image_url = $${fieldsToUpdate.length + 1}`);
      queryParams.push(imageUrl);
    }

    if (fieldsToUpdate.length === 0) {
      return res.status(400).json({ error: 'No fields provided for update' });
    }

    queryParams.push(userId);
    const updateQuery = `UPDATE users SET ${fieldsToUpdate.join(', ')} WHERE id = $${queryParams.length}`;

    // Update the user profile in the database
    await query(updateQuery, queryParams);

    res.status(200).json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
}
