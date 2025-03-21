import type { NextApiRequest, NextApiResponse } from 'next';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';

// Define the target directory for uploaded files
const targetDir = '/var/www/ktmguide/images';

// Ensure the directory exists
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// Configure Multer for disk storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, targetDir);
  },
  filename: (req, file, cb) => {
    const fileExtension = path.extname(file.originalname);
    cb(null, `${uuidv4()}${fileExtension}`); // Generate unique filename
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB max file size
});

// Middleware to handle file upload
const uploadMiddleware = upload.single('file');

// Extend NextApiRequest to include file
interface NextApiRequestWithFile extends NextApiRequest {
  file?: Express.Multer.File;
}

// Disable default body parser for form-data
export const config = {
  api: {
    bodyParser: false,
  },
};

// Utility function to run middleware
const runMiddleware = (req: NextApiRequest, res: NextApiResponse) =>
  new Promise<void>((resolve, reject) => {
    uploadMiddleware(req as any, res as any, (err: any) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });

export default async function handler(req: NextApiRequestWithFile, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    // Run Multer middleware to handle file upload
    await runMiddleware(req, res);

    // Extract file from request
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Generate public URL for the uploaded image
    const imageUrl = `https://images.ktmguide.com.np/${file.filename}`;

    return res.status(200).json({ message: 'File uploaded successfully', imageUrl });
  } catch (error) {
    console.error('Error uploading file:', error);
    return res.status(500).json({ error: 'Error uploading file' });
  }
}
