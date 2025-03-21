// pages/api/update-post/[id].ts
import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../../lib/dbs';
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
      image_urls, // Existing image URLs (JSON string)
      category,   // Category of the post
    } = req.body;

    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    // Check if the post exists and belongs to the user
    const postResult = await query(
      `SELECT * FROM posts WHERE id = $1 AND user_id = $2`,
      [id, userId]
    );

    if (postResult.rows.length === 0) {
      return res.status(404).json({ error: 'Post not found or not authorized' });
    }

    const imagesDir = '/var/www/ktmguide/images';
    if (!fs.existsSync(imagesDir)) {
      fs.mkdirSync(imagesDir, { recursive: true });
    }

    const updatedImageUrls = image_urls ? JSON.parse(image_urls) : [];
    const newImageUrls: string[] = [];

    // Save new uploaded images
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

    // Update post in database
    const updateResult = await query(
      `UPDATE posts SET 
        title = $1, 
        content = $2, 
        images = $3::jsonb,  -- Change this to jsonb
        category = $4 
      WHERE id = $5 AND user_id = $6 RETURNING *`,
      [
        title,
        description,
        JSON.stringify(finalImageUrls),  // Convert array to JSON string
        category,
        id,
        userId,
      ]
    );
    

    if (updateResult.rows.length > 0) {
      res.status(200).json({ message: 'Post updated successfully', post: updateResult.rows[0] });
    } else {
      res.status(404).json({ error: 'Post not found or not authorized' });
    }
  } catch (error) {
    console.error('Error updating post:', error);
    res.status(500).json({ error: 'Error updating post' });
  }
}
