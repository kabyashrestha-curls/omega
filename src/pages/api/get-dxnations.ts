import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URLS,
});

const getLists = async (req: NextApiRequest, res: NextApiResponse) => {
  const { userId, page = 1, limit = 8 } = req.query;

  if (!userId) {
    return res.status(400).json({ error: 'Missing userId in query parameters' });
  }

  const offset = (parseInt(page as string) - 1) * parseInt(limit as string);

  try {
    const client = await pool.connect();
    const result = await client.query(
      'SELECT * FROM dxnations WHERE user_id = $1 LIMIT $2 OFFSET $3',
      [userId, parseInt(limit as string), offset]
    );
    const listings = result.rows;

    // Get total count for pagination metadata
    const countResult = await client.query('SELECT COUNT(*) FROM dxnations WHERE user_id = $1', [userId]);
    const totalListings = parseInt(countResult.rows[0].count, 10);
    const totalPages = Math.ceil(totalListings / parseInt(limit as string));

    client.release();
    res.status(200).json({ listings, totalListings, totalPages, currentPage: page });
  } catch (error) {
    console.error('Error fetching listings:', error);
    res.status(500).json({ error: 'Error fetching listings' });
  }
};

export default getLists;
