import { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URLS,
});

const getActivationBySlug = async (req: NextApiRequest, res: NextApiResponse) => {
  const { slug } = req.query;

  // Ensure slug is provided and is a string
  if (typeof slug !== 'string') {
    return res.status(400).json({ error: 'Invalid slug parameter' });
  }

  try {
    const client = await pool.connect();
    const result = await client.query(`
      SELECT 
        id,
        title,
        description,
        address,
        coordinates[0] AS latitude,  -- Extract latitude (x) from point
        coordinates[1] AS longitude, -- Extract longitude (y) from point
        slug,
        image_urls,
        created_at,
        user_id,
        activation_date,
        end_date,  -- Add the dates field
        operator_callsign,  -- Add the operator_callsign field
        contact_count,  -- Add the contact_count field
        dxcc_entity  -- Add the dxcc_entity field
      FROM dxnations
      WHERE slug = $1
    `, [slug]);

    client.release();

    // Log the raw database result for debugging
    console.log('Raw result from database:', result.rows);

    if (result.rows.length > 0) {
      const listing = result.rows[0];

      // Convert image_urls to array if it's a string
      if (typeof listing.image_urls === 'string') {
        listing.image_urls = listing.image_urls.split(',').map((url: string) => url.trim());
      }

      // Include the new fields in the response
      const response = {
        id: listing.id,
        title: listing.title,
        description: listing.description,
        address: listing.address,
        latitude: listing.latitude,
        longitude: listing.longitude,
        slug: listing.slug,
        image_urls: listing.image_urls,
        created_at: listing.created_at,
        user_id: listing.user_id,
        activation_date: listing.activation_date,
        end_date:listing.end_date,  // Include dates
        operator_callsign: listing.operator_callsign,  // Include operator_callsign
        contact_count: listing.contact_count,  // Include contact_count
        dxcc_entity: listing.dxcc_entity,  // Include dxcc_entity
      };

      res.status(200).json(response);
    } else {
      res.status(404).json({ error: 'Listing not found' });
    }
  } catch (error) {
    console.error('Error fetching listing:', error);
    res.status(500).json({ error: 'Error fetching listing' });
  }
};

export default getActivationBySlug;
