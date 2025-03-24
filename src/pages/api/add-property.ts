import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../lib/dbs'; // Ensure this connects to your database
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
import fetch from 'node-fetch';

export const config = {
  api: {
    bodyParser: false, // Disable body parsing for file uploads
  },
};

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/heic', 'image/heif'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type') as any, false);
    }
  },
});

const uploadMiddleware = upload.array('images', 10);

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

async function getElevation(lat: number, lon: number): Promise<number> {
  try {
    // Call the Open Elevation API to get the elevation
    const response = await fetch(`https://api.open-elevation.com/api/v1/lookup?locations=${lat},${lon}`);
    const data = await response.json();

    if (data.results && data.results.length > 0) {
      return data.results[0].elevation; // Return the elevation from the API response
    }

    throw new Error('Elevation data not found');
  } catch (error) {
    console.error('Error fetching elevation:', error);
    throw new Error('Failed to fetch elevation');
  }
}

export default async function handler(req: NextApiRequestWithFiles, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    await runMiddleware(req, res, uploadMiddleware);

    const { title, description, propertyType, transactionType, address, price, youtubeLink, category, latitude, longitude } = req.body;

    if (!title || !address || !price || !category || !latitude || !longitude) {
      return res.status(400).json({ error: 'Missing required fields: title, location, price, category, latitude, or longitude' });
    }

    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized: Missing or invalid token' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    const files = req.files;
    const imageUrls: string[] = [];

    if (files && files.length > 0) {
      const imagesDir = '/var/www/ktmguide/images/properties';
      if (!fs.existsSync(imagesDir)) {
        fs.mkdirSync(imagesDir, { recursive: true });
      }

      for (const file of files) {
        const fileExtension = path.extname(file.originalname);
        const fileName = `${uuidv4()}${fileExtension}`;
        const filePath = path.join(imagesDir, fileName);
        fs.writeFileSync(filePath, new Uint8Array(file.buffer));
        const imageUrl = `https://images.ktmguide.com.np/properties/${fileName}`;
        imageUrls.push(imageUrl);
      }
    }

    // Fetch the elevation using latitude and longitude
    const elevation = await getElevation(parseFloat(latitude), parseFloat(longitude));

    const slug = title.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').slice(0, 50);

    const result = await query(
      `INSERT INTO properties (title, description, property_type, transaction_type, location, price, video_link, category, images, user_id, slug, latitude, longitude, elevation, created_at, updated_at) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, $11, $12, $13, NOW(), NOW()) RETURNING *`,
      [title, description, propertyType, transactionType, address, price, youtubeLink, category, JSON.stringify(imageUrls), userId, slug, latitude, longitude, elevation]
    );

    res.status(201).json({ success: true, property: result.rows[0] });
  } catch (error) {
    console.error('Error adding property:', error);
    res.status(500).json({ error: 'Error adding property' });
  }
}
