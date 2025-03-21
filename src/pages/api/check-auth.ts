// pages/api/check-auth.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../../utils/jwt';

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = authHeader.split(' ')[1];

  const decoded = verifyToken(token);

  if (!decoded) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  res.status(200).json({ message: 'Authenticated' });
};
