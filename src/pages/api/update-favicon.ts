import type { NextApiRequest, NextApiResponse } from 'next';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import util from 'util';

// Promisify fs methods
const unlinkAsync = util.promisify(fs.unlink);
const renameAsync = util.promisify(fs.rename);
const uploadDir = path.join(process.cwd(), 'uploads');

// Setup multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, 'favicon.ico'); // Renaming file to favicon.ico
  },
});

const upload = multer({ storage });

// Create a handler function
const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === 'POST') {
    // Use multer middleware to handle file upload
    upload.single('favicon')(
      req as any, // Cast to any to satisfy multer
      res as any, // Cast to any to satisfy multer
      async (err: any) => {
        if (err) {
          return res.status(500).json({ error: 'Error uploading file' });
        }

        try {
          const filePath = path.join(uploadDir, 'favicon.ico');
          const newPath = path.join(process.cwd(), 'icon.ico');

          // Remove old favicon if it exists
          if (fs.existsSync(newPath)) {
            await unlinkAsync(newPath);
          }

          // Move uploaded file to root directory
          await renameAsync(filePath, newPath);
          return res.status(200).json({ message: 'Favicon updated successfully' });
        } catch (error) {
          return res.status(500).json({ error: 'Error processing file' });
        }
      }
    );
  } else {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
};

export default handler;

export const config = {
  api: {
    bodyParser: false,
  },
};
