import { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../../lib/db';
import multer from 'multer';
import slugify from 'slugify';
import { put } from '@vercel/blob';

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

interface NextApiRequestWithFile extends NextApiRequest {
  file: Express.Multer.File;
}

const generateUniqueSlug = async (title: string) => {
  const baseSlug = slugify(title, { lower: true });
  let uniqueSlug = baseSlug;
  let index = 1;

  while (true) {
    const result = await query('SELECT COUNT(*) FROM articles WHERE slug = $1', [uniqueSlug]);
    if (parseInt(result.rows[0].count, 10) === 0) {
      return uniqueSlug;
    }
    uniqueSlug = `${baseSlug}-${index++}`;
  }
};

export default async function handler(req: NextApiRequestWithFile, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  try {
    await runMiddleware(req, res, upload.single('image'));

    const { article_title, subtitle, content } = req.body;
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };

    let imageUrl = '';
    if (req.file) {
      const file = req.file;
      const { url } = await put(file.originalname, file.buffer, { access: 'public' });
      imageUrl = url;
    }

    const slug = await generateUniqueSlug(article_title);

    const result = await query(
      'INSERT INTO articles (article_title, subtitle, content, image_url, slug, created_at) VALUES ($1, $2, $3, $4, $5, CURRENT_TIMESTAMP) RETURNING *',
      [article_title, subtitle, content, imageUrl, slug]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating article:', error);
    res.status(500).json({ error: 'Error creating article' });
  }
}
