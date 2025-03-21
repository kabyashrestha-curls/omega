import { NextApiRequest, NextApiResponse } from 'next';
import multer from 'multer';
import axios from 'axios';
import FormData from 'form-data';

export const config = {
  api: {
    bodyParser: false, // Disable body parser for handling form-data manually
  },
};

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // Set file size limit to 25MB
});

const uploadMiddleware = upload.single('image'); // Assuming the field name is 'image'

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
    // Run the upload middleware to process the file
    await runMiddleware(req, res, uploadMiddleware);

    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Create FormData to send to your VPS API
    const form = new FormData();
    form.append('file', file.buffer, file.originalname);

    // Send the form data to your VPS API
    const response = await axios.post('https://ktmguide.curllabs.com/app/api/upload.php', form, {
      headers: {
        ...form.getHeaders(),
      },
    });

    // Log the response from VPS API for debugging
    console.log('VPS API Response:', response.data);

    // Assuming the VPS API response includes the image URL
    if (response.data && response.data.imageUrl) {
      res.status(200).json({ imageUrl: response.data.imageUrl });
    } else {
      res.status(500).json({ error: 'Error uploading image to VPS' });
    }
  } catch (error) {
    console.error('Error uploading image:', error);
    res.status(500).json({ error: 'Error uploading image' });
  }
}
