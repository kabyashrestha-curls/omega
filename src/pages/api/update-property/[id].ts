import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../../lib/dbs';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
import { notifyAdmin } from '@/components/NotifyAdmin';
// Helper function to generate a slug from the title
const generateSlug = (title: string) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '');
};

// Check if slug already exists
const checkSlugExists = async (slug: string, id?: string) => {
  const queryText = id
    ? `SELECT 1 FROM properties WHERE slug = $1 AND id != $2`
    : `SELECT 1 FROM properties WHERE slug = $1`;
  const result = await query(queryText, id ? [slug, id] : [slug]);
  return result.rows.length > 0;
};

// Generate a unique slug
const generateUniqueSlug = async (title: string, id?: string) => {
  let baseSlug = generateSlug(title);
  let slug = baseSlug;
  let counter = 1;

  while (await checkSlugExists(slug, id)) {
    slug = `${baseSlug}-${counter}`;
    counter++;
  }

  return slug;
};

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

    if (!id || Array.isArray(id)) {
      return res.status(400).json({ error: 'Property ID is required and must be a single value' });
    }
    
    const {
      title,
      description,
      image_urls,
      category,
      price,
      location,
      transaction_type,
      property_type,
      youtube_link,
      latitude,
      longitude,
      area
    } = req.body;

    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    const propertyResult = await query(
      `SELECT * FROM properties WHERE id = $1 AND user_id = $2`,
      [id, userId]
    );

    if (propertyResult.rows.length === 0) {
      return res.status(404).json({ error: 'Property not found or not authorized' });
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

        fs.writeFileSync(filePath, new Uint8Array(file.buffer));

        const imageUrl = `https://images.ktmguide.com.np/${fileName}`;
        newImageUrls.push(imageUrl);
      }
    }

    const finalImageUrls = [...updatedImageUrls, ...newImageUrls];
    const slug = await generateUniqueSlug(title, id);

    const updateResult = await query(
      `UPDATE properties SET 
        title = $1, 
        description = $2, 
        price = $3, 
        location = $4, 
        transaction_type = $5, 
        property_type = $6, 
        video_link = $7, 
        category = $8, 
        images = $9::jsonb, 
        latitude = $10, 
        longitude = $11, 
        area = $12, 
        slug = $13,
        updated_at = NOW() 
      WHERE id = $14 AND user_id = $15 RETURNING *`,
      [
        title,
        description,
        price,
        location,
        transaction_type,
        property_type,
        youtube_link,
        category,
        JSON.stringify(finalImageUrls),
        latitude,
        longitude,
        area,
        slug,
        id,
        userId,
      ]
    );

    if (updateResult.rows.length > 0) {
    const updatedProperty = updateResult.rows[0];

    // ✅ Notify admin after successful update
    await notifyAdmin(
    '✏️ Property Edited',
      `
    Hello Admin,

    A property has been successfully updated. Here are the details:

    ----------------------------------------
    Property ID: ${updatedProperty.id}
    Title: ${updatedProperty.title}
    Description: ${updatedProperty.description || 'N/A'}
    Category: ${updatedProperty.category || 'N/A'}
    Transaction Type: ${updatedProperty.transaction_type || 'N/A'}
    Property Type: ${updatedProperty.property_type || 'N/A'}
    Price: ${updatedProperty.price || 'N/A'}
    Location: ${updatedProperty.location || 'N/A'}
    Area: ${updatedProperty.area || 'N/A'}
    Updated By User ID: ${userId}
    Updated At: ${new Date().toLocaleString()}
    ----------------------------------------

    You can view the updated property here: https://omegarealhomes.com/properties/${updatedProperty.slug}

    Best regards,
    Your Property Management System
  `);

    res.status(200).json({ 
      message: 'Property updated successfully', 
      property: updatedProperty 
    });
  } else {
    res.status(404).json({ error: 'Property not found or not authorized' });
  }
  } catch (error) {
    console.error('Error updating property:', error);
    res.status(500).json({ error: 'Error updating property' });
  }
}