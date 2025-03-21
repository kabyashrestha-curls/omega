import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../../lib/db';
import multer from 'multer';
import slugify from 'slugify';
import { put } from '@vercel/blob';

export const config = {
  api: {
    bodyParser: false,
  },
};

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fieldSize: 25 * 1024 * 1024, // 25MB field size limit
  },
});
const uploadMiddleware = upload.array('images', 10); // Allow multiple images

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
      categories,
      duration,
      price,
      maxElevation,
      image_urls,
      itinerary,
    } = req.body;

    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    const packageIncludes = Array.isArray(req.body.packageIncludes) 
      ? req.body.packageIncludes 
      : JSON.parse(req.body.packageIncludes); // Parse if it's a JSON string

    const packageExcludes = Array.isArray(req.body.packageExcludes) 
      ? req.body.packageExcludes 
      : JSON.parse(req.body.packageExcludes); // Parse if it's a JSON string

    // Format the items as valid PostgreSQL array literals with double quotes
    const packageIncludesArray = `{${packageIncludes.map((item: string) => `"${item.trim()}"`).join(',')}}`;
    const packageExcludesArray = `{${packageExcludes.map((item: string) => `"${item.trim()}"`).join(',')}}`;

    // Ensure image_urls is parsed from the frontend as it's being sent as a JSON string
    const updatedImageUrls = JSON.parse(image_urls);
    const newImageUrls: string[] = [];

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const { url } = await put(file.originalname, file.buffer, { access: 'public' });
        newImageUrls.push(url);
      }
    }

    const finalImageUrls = [...updatedImageUrls, ...newImageUrls];

    // Format finalImageUrls as a PostgreSQL array literal
    const finalImageUrlsArray = `{${finalImageUrls.map(url => `"${url}"`).join(',')}}`;

    // If itinerary is an array, convert it to a comma-separated string or ensure it's a string
    const itineraryString = Array.isArray(itinerary) ? itinerary.join(', ') : String(itinerary);

    const slug = slugify(title, { lower: true });

    const updateResult = await query(
      `UPDATE listings SET title = $1, description = $2, categories = $3, duration = $4, price = $5, max_elevation = $6, package_includes = $7, package_excludes = $8, image_urls = $9, itinerary = $10, slug = $11 WHERE id = $12 AND user_id = $13 RETURNING *`,
      [
        title,
        description,
        categories,
        duration,
        price,
        maxElevation,
        packageIncludesArray, // Use the correctly formatted PostgreSQL array
        packageExcludesArray, // Use the correctly formatted PostgreSQL array
        finalImageUrlsArray, // Use the correctly formatted PostgreSQL array
        itineraryString, // Use the string for itinerary
        slug,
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
