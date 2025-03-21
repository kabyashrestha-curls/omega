import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const result = await query('SELECT * FROM navigation ORDER BY position ASC');
      res.status(200).json(result.rows);
     
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch menus' });
    }
  } else if (req.method === 'POST') {
    const { title, url, position, parent_id, inactive } = req.body;
    try {
      const result = await query(
        'INSERT INTO navigation (title, url, position, parent_id, inactive) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [title, url, position, parent_id, inactive]
      );
      res.status(201).json(result.rows[0]);
    } catch (error) {
      res.status(500).json({ error: 'Failed to add menu item' });
    }
  } else if (req.method === 'PUT') {
    const { id, title, url, position, parent_id, inactive } = req.body;
    try {
      const result = await query(
        'UPDATE navigation SET title = $1, url = $2, position = $3, parent_id = $4, inactive = $5 WHERE id = $6 RETURNING *',
        [title, url, position, parent_id, inactive, id]
      );
      res.status(200).json(result.rows[0]);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update menu item' });
    }
  } else if (req.method === 'DELETE') {
    const { id } = req.body;
    try {
      await query('DELETE FROM navigation WHERE id = $1', [id]);
      res.status(204).end();
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete menu item' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
