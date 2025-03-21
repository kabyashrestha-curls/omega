import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const getListingBySlug = async (req: NextApiRequest, res: NextApiResponse) => {
  const { slug } = req.query;

  try {
    const client = await pool.connect();
    const result = await client.query(`
      SELECT 
        id,
        title,
        description,
        image_urls,
      
        created_at,
        user_id,
        youtube_link,
    
        category
      FROM lists 
      WHERE slug = $1
    `, [slug]);
    client.release();

    // Log the raw database result
    console.log('Raw result from database:', result.rows);

    if (result.rows.length > 0) {
      const listing = result.rows[0];

      // Log the fetched listing before processing
      console.log('Fetched listing:', listing);

      // Convert image_urls to array if it's a string
      if (typeof listing.image_urls === 'string') {
        listing.image_urls = listing.image_urls.split(',').map((url: string) => url.trim());
      }

      // Ensure itinerary is a valid JSON string
      if (typeof listing.itinerary === 'string') {
        try {
          listing.itinerary = JSON.parse(listing.itinerary); // Parse it if needed
        } catch (error) {
          console.error('Error parsing itinerary:', error);
          listing.itinerary = []; // Default to an empty array on error
        }
      }

      // Log the processed listing
      console.log('Processed listing:', listing);

      res.status(200).json(listing);
    } else {
      res.status(404).json({ error: 'Listing not found' });
    }
  } catch (error) {
    console.error('Error fetching listing:', error);
    res.status(500).json({ error: 'Error fetching listing' });
  }
};

export default getListingBySlug;
