import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../../lib/dbs';
import multer from 'multer';
import slugify from 'slugify';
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
      address,
      latitude,
      longitude,
      activation_date,
      end_date,
      operator_callsign,
      dxcc_entity,
      contact_count,
      band_frequencies,
      image_urls, // Existing image URLs as JSON string
    } = req.body;

    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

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

        // Save the image
        fs.writeFileSync(filePath, new Uint8Array(file.buffer));

        // Add full URL
        const imageUrl = `https://images.ktmguide.com.np/${fileName}`;
        newImageUrls.push(imageUrl);
      }
    }

    const finalImageUrls = [...updatedImageUrls, ...newImageUrls];

    // Generate slug from title
    const slug = slugify(title, { lower: true });

    // Handle band frequencies as an array
    const bandFrequencies = Array.isArray(band_frequencies)
      ? band_frequencies
      : typeof band_frequencies === 'string'
      ? band_frequencies.split(',')
      : [];

    const updateResult = await query(
      `UPDATE dxnations SET 
        title = $1, 
        description = $2, 
        address = $3, 
        coordinates = POINT($4, $5), 
        image_urls = $6::text[], 
        slug = $7, 
        activation_date = $8, 
        end_date = $9, 
        operator_callsign = $10, 
        dxcc_entity = $11, 
        contact_count = $12, 
        band_frequencies = $13::text[]
      WHERE id = $14 AND user_id = $15 RETURNING *`,
      [
        title,
        description,
        address,
        latitude,
        longitude,
        finalImageUrls,
        slug,
        activation_date,
        end_date || null,
        operator_callsign,
        dxcc_entity,
        contact_count || 0,
        bandFrequencies,
        id,
        userId,
      ]
    );

    if (updateResult.rows.length > 0) {
      res.status(200).json({ message: 'Activation updated successfully', activation: updateResult.rows[0] });
    } else {
      res.status(404).json({ error: 'Activation not found or not authorized' });
    }
  } catch (error) {
    console.error('Error updating activation:', error);
    res.status(500).json({ error: 'Error updating activation' });
  }
}
