import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../lib/dbs'; // Ensure this connects to your database
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';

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

const uploadMiddleware = upload.array('images', 10); // Allow up to 10 images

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

    const { title, subtitle, content, category } = req.body;

    // Validate required fields
    if (!title || !content || !category) {
      return res.status(400).json({ error: 'Missing required fields: title, content, or category' });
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
      const imagesDir = '/var/www/ktmguide/images/posts';
      if (!fs.existsSync(imagesDir)) {
        fs.mkdirSync(imagesDir, { recursive: true });
      }

      for (const file of files) {
        const fileExtension = path.extname(file.originalname);
        const fileName = `${uuidv4()}${fileExtension}`;
        const filePath = path.join(imagesDir, fileName);
        fs.writeFileSync(filePath, new Uint8Array(file.buffer));
        const imageUrl = `https://images.ktmguide.com.np/posts/${fileName}`;
        imageUrls.push(imageUrl);
      }
    }

    // Replace base64 image URLs in content with the new image URLs
    let updatedContent = content;
    const regex = /<img src="data:image\/[^;]+;base64,([^"]+)"/g;
    let match;

    // Loop through all base64 images in content and replace them
    while ((match = regex.exec(content)) !== null) {
      const base64Image = match[0]; // Full base64 image data
      const imageUrl = imageUrls.shift(); // Get the first image URL from the imageUrls array
      if (imageUrl) {
        updatedContent = updatedContent.replace(base64Image, `<img src="${imageUrl}" />`);
      }
    }

    // Generate a slug from the title
    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '') // Remove non-alphanumeric characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .slice(0, 50);

    // Insert into posts table including user_id
    const result = await query(
      `INSERT INTO posts 
         (title, subtitle, content, category, images, user_id, slug, created_at, updated_at) 
        VALUES ($1, $2, $3, $4, $5::jsonb, $6, $7, NOW(), NOW()) RETURNING *`,
      [title, subtitle, updatedContent, category, JSON.stringify(imageUrls), userId, slug]
    );

    res.status(201).json({ success: true, post: result.rows[0] });
  } catch (error) {
    console.error('Error adding post:', error);
    res.status(500).json({ error: 'Error adding post' });
  }
}
