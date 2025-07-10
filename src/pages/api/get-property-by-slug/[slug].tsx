import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URLS,
});

const getListBySlug = async (req: NextApiRequest, res: NextApiResponse) => {
  const { slug } = req.query;

  try {
    const client = await pool.connect();
    const result = await client.query(`
      SELECT 
        id,
        title,
        description,
        area,
        price,  -- Add price
        property_type,  -- Add property_type
        transaction_type,  -- Add transaction_type
        location,
        latitude,
        longitude,
        slug,
        images,
        created_at,
        updated_at,  -- Add updated_at
        video_link,
        category,
        user_id
      FROM properties
      WHERE slug = $1
    `, [slug]);
    client.release();

    // Log the raw database result for debugging purposes
   // console.log('Raw result from database:', result.rows);

    if (result.rows.length > 0) {
      const listing = result.rows[0];

      // Convert image_urls to an array if it's a string (in case it's stored as a comma-separated string)
      if (typeof listing.images === 'string') {
        listing.images = listing.images.split(',').map((url: string) => url.trim());
      }

      res.status(200).json(listing);
    } else {
      res.status(404).json({ error: 'Listing not found' });
    }
  } catch (error) {
    console.error('Error fetching listing:', error);
    res.status(500).json({ error: 'Error fetching listing' });
  }
};

export default getListBySlug;
