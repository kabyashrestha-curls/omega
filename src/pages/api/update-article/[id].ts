import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';
import multer from 'multer';
import slugify from 'slugify';
import { put } from '@vercel/blob';
import { verify } from 'jsonwebtoken';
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
    const { article_title, subtitle, content } = req.body;
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    let imageUrl = '';
    if (req.file) {
      const file = req.file;
      const { url } = await put(file.originalname, file.buffer, { access: 'public' });
      imageUrl = url;
    } else {
      const result = await query('SELECT image_url FROM articles WHERE id = $1', [id]);
      if (result.rows.length > 0) {
        imageUrl = result.rows[0].image_url;
      }
    }

    const processedContent = await uploadImagesFromContent(content);
    const slug = slugify(article_title, { lower: true });

    const updateResult = await query(
      'UPDATE articles SET article_title = $1, subtitle = $2, content = $3, image_url = $4, slug = $5 WHERE id = $6 RETURNING id',
      [article_title, subtitle, processedContent, imageUrl, slug, id]
    );

    if (updateResult.rows.length > 0) {
      res.status(200).json({ message: 'Article updated successfully' });
    } else {
      res.status(404).json({ error: 'Article not found' });
    }
  } catch (error) {
    console.error('Error updating article:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}
