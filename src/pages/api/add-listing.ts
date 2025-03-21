import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../lib/db';
import multer from 'multer';
import { put } from '@vercel/blob';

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
    fieldSize: 25 * 1024 * 1024, // 25MB field size limit
  },
});

const uploadMiddleware = upload.array('images', 10); // Limit to 10 images

// Function to run middleware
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

// Extend NextApiRequest type to include file property
interface NextApiRequestWithFiles extends NextApiRequest {
  files: Express.Multer.File[];
}

export default async function handler(req: NextApiRequestWithFiles, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    // Run the file upload middleware
    await runMiddleware(req, res, uploadMiddleware);

    // Retrieve data from the request
    const { title, slug, description, categories, duration, price, maxElevation, itinerary, youtubeLink, packageIncludes, packageExcludes } = req.body;

    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    // Store image URLs
    const imageUrls = await Promise.all(
      files.map(async (file) => {
        const { url } = await put(file.originalname, file.buffer, { access: 'public' });
        return url;
      })
    );

      // Convert newline-separated strings into arrays
const includesArray = packageIncludes.split('\n').map((item: string) => item.trim());
const excludesArray = packageExcludes.split('\n').map((item: string) => item.trim());

    // Insert listing into the database with the new fields
    const result = await query(
      `INSERT INTO listings (
          title, 
          slug, 
          description, 
          categories, 
          duration, 
          price, 
          max_elevation, 
          image_urls, 
          itinerary, 
          user_id, 
          youtube_link, 
          package_includes, 
          package_excludes
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8::text[], $9, $10, $11, $12::text[], $13::text[]
        ) RETURNING *`,
      [
        title, 
        slug, 
        description, 
        categories, 
        duration, 
        price, 
        maxElevation, 
        imageUrls, 
        itinerary, 
        userId, 
        youtubeLink, 
        includesArray, 
        excludesArray
      ] 
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating listing:', error);
    res.status(500).json({ error: 'Error creating listing' });
  }
}
