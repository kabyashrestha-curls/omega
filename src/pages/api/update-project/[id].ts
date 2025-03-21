// pages/api/update-project/[id].tsx

import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';
import multer from 'multer';
import { verify } from 'jsonwebtoken';
import slugify from 'slugify';
import { put } from '@vercel/blob';
import { JSDOM } from 'jsdom';

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fieldSize: 25 * 1024 * 1024, // 25MB field size limit
  },
});

export const config = {
  api: {
    bodyParser: false,
  },
};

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

const uploadImagesFromContent = async (content: string) => {
  const dom = new JSDOM(content);
  const document = dom.window.document;
  const imageElements = document.querySelectorAll('img');

  const imageUploadPromises = Array.from(imageElements).map(async (img) => {
    if (img.src.startsWith('data:image')) {
      const base64Data = img.src.split(',')[1];
      const buffer = Buffer.from(base64Data, 'base64');
      const { url } = await put(`content-image-${Date.now()}.png`, buffer, { access: 'public' });
      img.src = url;
    }
  });

  await Promise.all(imageUploadPromises);

  return document.body.innerHTML;
};

interface NextApiRequestWithFile extends NextApiRequest {
  file: Express.Multer.File;
}

export default async function handler(req: NextApiRequestWithFile, res: NextApiResponse) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    await runMiddleware(req, res, upload.single('image'));

    const { id } = req.query;
    const { title, content, date, amount, client, key_experts } = req.body;
    let { categories } = req.body; // Directly handle categories field

    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    let imageUrl: string = '';

    if (req.file) {
      const file = req.file;
      const { url } = await put(file.originalname, file.buffer, { access: 'public' });
      imageUrl = url;
    } else {
      const result = await query('SELECT image_url FROM projects WHERE id = $1 AND user_id = $2', [id, userId]);
      if (result.rows.length > 0) {
        imageUrl = result.rows[0].image_url;
      }
    }

    const processedContent = await uploadImagesFromContent(content);
    const slug = slugify(title, { lower: true });

    // If 'categories' is 'new', handle adding new category directly
    if (categories === 'new') {
      const { newCategory } = req.body;
      if (!newCategory) {
        return res.status(400).json({ error: 'New category name is required' });
      }
      
      // Check if the category already exists
      const existingCategoryResult = await query('SELECT name FROM categories WHERE name = $1', [newCategory]);
      if (existingCategoryResult.rows.length === 0) {
        // Add new category to the 'categories' field of 'projects' table
        categories = newCategory;
      } else {
        // Use existing category name if it already exists
        categories = existingCategoryResult.rows[0].name;
      }
    }

    const updateResult = await query(
      'UPDATE projects SET title = $1, content = $2, image_url = $3, slug = $4, categories = $5, date = $6, amount = $7, client = $8, key_experts = $9 WHERE id = $10 AND user_id = $11 RETURNING id',
      [title, processedContent, imageUrl, slug, categories, date, amount, client, key_experts, id, userId]
    );

    if (updateResult.rows.length > 0) {
      res.status(200).json({ message: 'Project updated successfully' });
    } else {
      res.status(404).json({ error: 'Project not found or not authorized' });
    }
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}
