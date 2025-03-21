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
        address,
        latitude,
        longitude,
        slug,
        image_urls,
        created_at,
        user_id,
        youtube_link,
        category,
        phone_number,
        contact_email,
        website_link

      FROM lists
      WHERE slug = $1
    `, [slug]);
    client.release();

    // Log the raw database result
    console.log('Raw result from database:', result.rows);

    if (result.rows.length > 0) {
      const listing = result.rows[0];

      // Convert image_urls to array if it's a string
      if (typeof listing.image_urls === 'string') {
        listing.image_urls = listing.image_urls.split(',').map((url: string) => url.trim());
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
