import type { NextApiRequest, NextApiResponse } from 'next';
import { verify } from 'jsonwebtoken';
import { query } from '../../lib/db';
import multer from 'multer';
import { put } from '@vercel/blob';

export const config = {
  api: {
    bodyParser: false,
  },
};

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.fieldname.startsWith('avatar-') || file.fieldname === 'image') {
      cb(null, true);
    } else {
      cb(new multer.MulterError('LIMIT_UNEXPECTED_FILE', file.fieldname));
    }
  }
}).any();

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
    await runMiddleware(req, res, upload);

    const { title, description, company_policy, vision, our_team } = req.body;
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: number };
    const userId = decoded.userId;

    // Initialize imageUrl with existing data
    let imageUrl = '';
    if (req.files.find(file => file.fieldname === 'image')) {
      const imageFile = req.files.find(file => file.fieldname === 'image')!;
      const { url } = await put(imageFile.originalname, imageFile.buffer, { access: 'public' });
      imageUrl = url;
    } else {
      // Retrieve existing image_url from the database if no new image is uploaded
      const result = await query('SELECT image_url FROM about WHERE id = 1');
      imageUrl = result.rows[0]?.image_url || '';
    }

    const teamMembers = JSON.parse(our_team);
    for (let i = 0; i < req.files.length; i++) {
      if (req.files[i].fieldname.startsWith('avatar-')) {
        const { url } = await put(req.files[i].originalname, req.files[i].buffer, { access: 'public' });
        const index = parseInt(req.files[i].fieldname.split('-')[1], 10);
        teamMembers[index].avatarImageUrl = url;
      }
    }

    const result = await query(
      'UPDATE about SET title = $1, image_url = $2, description = $3, company_policy = $4, vision = $5, our_team = $6, updated_at = CURRENT_TIMESTAMP WHERE id = 1 RETURNING *',
      [title, imageUrl || null, description, company_policy, vision, JSON.stringify(teamMembers)]
    );

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Error updating about data:', error);
    res.status(500).json({ error: 'Error updating about data' });
  }
}
