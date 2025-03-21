// pages/api/rename-category.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  const { oldName, newName } = req.body;

  try {
    const result = await query(
      'UPDATE projects SET categories = $1 WHERE categories = $2',
      [newName, oldName]
    );

    res.status(200).json({ message: 'Category renamed successfully' });
  } catch (error) {
    console.error('Error renaming category:', error);
    res.status(500).json({ error: 'Error renaming category' });
  }
}
