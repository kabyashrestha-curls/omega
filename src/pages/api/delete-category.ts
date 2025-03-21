// pages/api/delete-category.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }

  const { name } = req.body;

  try {
    // Update posts to 'Uncategorized'
    await query("UPDATE posts SET category = 'Uncategorized' WHERE category = $1", [name]);

    // Optional: Remove the category entirely (if stored in a separate table)
    await query('DELETE FROM categories WHERE name = $1', [name]); // Only if you have a 'categories' table

    res.status(200).json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Error deleting category:', error);
    res.status(500).json({ error: 'Error deleting category' });
  }
}

