// pages/api/increment-view-count.ts

import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const incrementViewCount = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === 'POST') {
    const { postId } = req.body;

    if (!postId) {
      return res.status(400).json({ error: 'Post ID is required' });
    }

    try {
      const client = await pool.connect();
      await client.query('UPDATE posts SET view_count = view_count + 1 WHERE id = $1', [postId]);
      client.release();
      return res.status(200).json({ message: 'View count incremented successfully' });
    } catch (error) {
      console.error('Error incrementing view count:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  } else {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
};

export default incrementViewCount;
