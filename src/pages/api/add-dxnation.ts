import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../lib/dbs'; // Ensure this connects to your database
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';

export const config = {
  api: {
    bodyParser: false,
  },
};

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type') as any, false);
    }
  },
});

const uploadMiddleware = upload.array('images', 50);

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

interface NextApiRequestWithFiles extends NextApiRequest {
  files: Express.Multer.File[];
}

export default async function handler(req: NextApiRequestWithFiles, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    // Run file upload middleware
    await runMiddleware(req, res, uploadMiddleware);

    const { title, description, address, latitude, longitude, activation_date, end_date, operator_callsign, dxcc_entity, contact_count, band_frequencies } = req.body;

    // Validate required fields
    if (!title || !latitude || !longitude) {
      return res.status(400).json({ error: 'Missing required fields: title, latitude, or longitude' });
    }

    // JWT verification
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized: Missing or invalid token' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    // Handle image uploads
    const files = req.files;
    const imageUrls: string[] = [];

    if (files && files.length > 0) {
      const imagesDir = '/var/www/ktmguide/images';
      if (!fs.existsSync(imagesDir)) {
        fs.mkdirSync(imagesDir, { recursive: true });
      }

      for (const file of files) {
        const fileExtension = path.extname(file.originalname);
        const fileName = `${uuidv4()}${fileExtension}`;
        const filePath = path.join(imagesDir, fileName);
        fs.writeFileSync(filePath, new Uint8Array(file.buffer));
        const imageUrl = `https://images.ktmguide.com.np/${fileName}`;
        imageUrls.push(imageUrl);
      }
    }

    // Generate a slug from the title
    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "") // Remove non-alphanumeric characters
      .replace(/\s+/g, "-") // Replace spaces with hyphens
      .slice(0, 50);

    // Get the band frequencies and ensure it's an array
    const bandFrequencies = Array.isArray(band_frequencies) 
      ? band_frequencies 
      : band_frequencies && typeof band_frequencies === 'string' 
        ? band_frequencies.split(',') 
        : []; 
    console.log("Received operator_call_sign:", operator_callsign);

    // Insert into dxnations table
    const result = await query(
      `INSERT INTO dxnations 
         (slug, title, description, address, coordinates, image_urls, activation_date, end_date, operator_callsign, dxcc_entity, contact_count, band_frequencies, user_id) 
        VALUES ($1, $2, $3, $4, POINT($5, $6), $7::text[], $8, $9, $10, $11, $12, $13::text[], $14) RETURNING *`,
      [
        slug,
        title,
        description,
        address,
        latitude,
        longitude,
        imageUrls,
        activation_date,
        end_date || null,  // Ensure null if not provided
        operator_callsign,
        dxcc_entity,
        contact_count || 0,
        bandFrequencies,
        userId,
      ]
    );

    res.status(201).json({ success: true, dxnation: result.rows[0] });
  } catch (error) {
    console.error('Error adding DX nation:', error);
    res.status(500).json({ error: 'Error adding DX nation' });
  }
}
