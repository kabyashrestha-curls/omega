import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../../lib/dbs';
import multer from 'multer';
import slugify from 'slugify';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
import axios from 'axios';  // Import axios for making HTTP requests

export const config = {
  api: {
    bodyParser: false,
  },
};

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB file size limit
  },
});
const uploadMiddleware = upload.array('images', 30);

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

// Extend NextApiRequest type to include files property
interface NextApiRequestWithFiles extends NextApiRequest {
  files: Express.Multer.File[];
}

export default async function handler(req: NextApiRequestWithFiles, res: NextApiResponse) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    await runMiddleware(req, res, uploadMiddleware);

    const { id } = req.query;
    const {
      title,
      description,
      category,
      image_urls, // Existing image URLs as JSON string
      address,
      latitude,
      longitude,
      phone_number,
      contact_email,
      website_link,
      youtubeLink,
    } = req.body;

    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    // Get elevation using the Open-Elevation API
    let elevation = null;
    if (latitude && longitude) {
      try {
        const elevationResponse = await axios.get(`https://api.open-elevation.com/api/v1/lookup?locations=${latitude},${longitude}`);
        if (elevationResponse.data.results && elevationResponse.data.results.length > 0) {
          elevation = elevationResponse.data.results[0].elevation;
        }
      } catch (error) {
        console.error('Error fetching elevation:', error);
      }
    }

    const imagesDir = '/var/www/ktmguide/images';
    if (!fs.existsSync(imagesDir)) {
      fs.mkdirSync(imagesDir, { recursive: true });
    }

    const updatedImageUrls = image_urls ? JSON.parse(image_urls) : [];
    const newImageUrls: string[] = [];

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const fileExtension = path.extname(file.originalname);
        const fileName = `${uuidv4()}${fileExtension}`;
        const filePath = path.join(imagesDir, fileName);

        // Write the image file to the images directory
        fs.writeFileSync(filePath, new Uint8Array(file.buffer));

        // Add the full URL of the uploaded image
        const imageUrl = `https://images.ktmguide.com.np/${fileName}`;
        newImageUrls.push(imageUrl);
      }
    }

    const finalImageUrls = [...updatedImageUrls, ...newImageUrls];
    const slug = slugify(title, { lower: true });

    const updateResult = await query(
      `UPDATE lists SET 
        title = $1, 
        description = $2, 
        category = $3, 
        image_urls = $4, 
        slug = $5, 
        address = $6, 
        latitude = $7, 
        longitude = $8, 
        phone_number = $9, 
        contact_email = $10, 
        website_link = $11, 
        youtube_link = $12, 
        elevation = $13
      WHERE id = $14 AND user_id = $15 RETURNING *`,
      [
        title,
        description,
        category,
        finalImageUrls,
        slug,
        address,
        latitude,
        longitude,
        phone_number || null,
        contact_email || null,
        website_link || null,
        youtubeLink || null,
        elevation, // Add the calculated elevation here
        id,
        userId,
      ]
    );

    if (updateResult.rows.length > 0) {
      res.status(200).json({ message: 'Listing updated successfully', listing: updateResult.rows[0] });
    } else {
      res.status(404).json({ error: 'Listing not found or not authorized' });
    }
  } catch (error) {
    console.error('Error updating listing:', error);
    res.status(500).json({ error: 'Error updating listing' });
  }
}
