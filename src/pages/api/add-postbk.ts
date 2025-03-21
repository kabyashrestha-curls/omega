import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../lib/db';
import multer from 'multer';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';

const mkdir = promisify(fs.mkdir);
const access = promisify(fs.access);

const uploadDir = path.join(process.cwd(), 'public/uploads');

const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    try {
      await access(uploadDir);
    } catch {
      await mkdir(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  },
});

const upload = multer({ storage });

export const config = {
  api: {
    bodyParser: false,
  },
};

const uploadMiddleware = upload.single('image');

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
interface NextApiRequestWithFile extends NextApiRequest {
  file: Express.Multer.File;
}

export default async function handler(req: NextApiRequestWithFile, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    await runMiddleware(req, res, uploadMiddleware);

    const { title, content, categories } = req.body; // Ensure categories is extracted correctly
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    const imageUrl = `/uploads/${req.file.filename}`;
    const slug = generateSlug(title); // Assuming you have a function to generate slugs

    const result = await query(
      'INSERT INTO posts (title, content, categories, image_url, user_id, slug) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [title, content, categories, imageUrl, userId, slug]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ error: 'Error creating post' });
  }
}

function generateSlug(title: string): string {
  return title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}
