import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../lib/dbs';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
import fetch from 'node-fetch';

export const config = {
  api: {
    bodyParser: false,
  },
};

// Use memory storage for file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB file size limit per file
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

// Middleware to handle multiple images (max 50 images)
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

// Extend NextApiRequest to include `files` property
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
    // Run the file upload middleware
    await runMiddleware(req, res, uploadMiddleware);

    // Parse form data fields manually
    const { title, slug, description, category, youtubeLink, address, latitude, longitude, contactEmail, phoneNumber, websiteLink } = req.body;

    // Validate required fields
    if (!title || !slug || !category) {
      return res.status(400).json({ error: 'Missing required fields: title, slug, or category' });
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

    // If no images are uploaded, use the default image
    if (!files || files.length === 0) {
      imageUrls.push('https://ktmguide.com.np/uploads/default-project-image.jpg');
    } else {
      // Ensure the images directory exists on the VPS outside the Docker container
      const imagesDir = '/var/www/ktmguide/images'; // The directory on your VPS
      if (!fs.existsSync(imagesDir)) {
        fs.mkdirSync(imagesDir, { recursive: true });
      }

      // Process each uploaded file
      for (const file of files) {
        const fileExtension = path.extname(file.originalname); // Get file extension
        const fileName = `${uuidv4()}${fileExtension}`; // Generate unique file name

        const filePath = path.join(imagesDir, fileName); // Path to save the image in the VPS

        // Write the image file to the images directory on the VPS (cast buffer to Uint8Array)
        fs.writeFileSync(filePath, new Uint8Array(file.buffer));

        // Add the full URL of the uploaded image
        const imageUrl = `https://images.ktmguide.com.np/${fileName}`;
        imageUrls.push(imageUrl);
      }
    }

    // Get elevation from the Open Elevation API
    const elevation = await getElevation(parseFloat(latitude), parseFloat(longitude));

    // Insert data into the database
    const result = await query(
      `INSERT INTO lists (title, slug, description, category, image_urls, user_id, youtube_link, address, latitude, longitude, contact_email, phone_number, website_link, elevation) 
       VALUES ($1, $2, $3, $4, $5::text[], $6, $7, $8, $9, $10, $11, $12, $13, $14) RETURNING *`,
      [title, slug, description, category, imageUrls, userId, youtubeLink, address, latitude, longitude, contactEmail, phoneNumber, websiteLink, elevation]
    );

    res.status(201).json({ success: true, listing: result.rows[0] });
  } catch (error) {
    console.error('Error creating listing:', error);
    res.status(500).json({ error: 'Error creating listing' });
  }
}
