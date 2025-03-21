import { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';
import { query } from '../../lib/dbs';

const generateUniqueSlug = async (title: string) => {
  const slug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  let uniqueSlug = slug;
  let index = 1;

  while (true) {
    const result = await query('SELECT COUNT(*) FROM lists WHERE slug = $1', [uniqueSlug]);
    if (parseInt(result.rows[0].count, 10) === 0) {
      return uniqueSlug;
    }
    uniqueSlug = `${slug}-${index++}`;
  }
};

const getAddressFromLatLng = async (latitude: number, longitude: number) => {
  const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&addressdetails=1&accept-language=en`;
  try {
    const response = await axios.get(url, {
      headers: { 'User-Agent': 'YourAppName/1.0 (your.email@example.com)' }
    });

    if (response.data?.address) {
      const addressParts = [
        response.data.address.road,
        response.data.address.village,
        response.data.address.city_district,
        response.data.address.municipality,
        response.data.address.county,
        response.data.address.state,
        response.data.address.country
      ];

      return addressParts.filter(Boolean).join(', ');
    }
    return null;
  } catch (error) {
    console.error('Error fetching address:', error);
    return null;
  }
};

const getElevationFromLatLng = async (latitude: number, longitude: number) => {
  const url = `https://api.open-elevation.com/api/v1/lookup?locations=${latitude},${longitude}`;
  try {
    const response = await axios.get(url);
    if (response.data?.results?.[0]?.elevation) {
      return response.data.results[0].elevation;
    }
    return null;
  } catch (error) {
    console.error('Error fetching elevation:', error);
    return null;
  }
};

const calculateScore = (rating: number, numberOfRatings: number) => {
  const C = 1000;
  const B = 400;
  return (rating * numberOfRatings + C) / (numberOfRatings + C) + (numberOfRatings * B) / (numberOfRatings + B);
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const listings = req.body.listings;

  if (!Array.isArray(listings) || listings.length === 0) {
    return res.status(400).json({ error: 'Invalid or empty CSV data provided' });
  }

  try {
    for (const listing of listings) {
      const {
        title,
        description,
        image_url,  // Single image URL (not array)
        latitude,
        longitude,
        category,
        phone_number,
        website_link,
        score, // Already calculated score from CSV
        contact_email
      } = listing;

      if (!title || !latitude || !longitude || isNaN(latitude) || isNaN(longitude)) {
        return res.status(400).json({ error: 'Invalid title, latitude, or longitude in one or more listings' });
      }

      const address = await getAddressFromLatLng(latitude, longitude);
      const elevation = await getElevationFromLatLng(latitude, longitude);
      const slug = await generateUniqueSlug(title);

      // Use the image URL passed from the frontend
      const storedImageUrl = image_url || 'https://ktmguide.com.np/uploads/default-project-image.jpg';

      await query(
        `INSERT INTO lists (title, slug, description, latitude, longitude, image_urls, user_id, category, address, score, contact_email, phone_number, website_link, elevation) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)`,
        [
          title,
          slug,
          description,
          latitude,
          longitude,
          storedImageUrl, // Store as a single string, not array
          4,
          category,
          address,
          score, // Using the score directly from the CSV
          contact_email,
          phone_number,
          website_link,
          elevation // Elevation fetched from the new API
        ]
      );
    }

    res.status(201).json({ success: true, message: 'Listings uploaded successfully' });
  } catch (error) {
    console.error('Error inserting data:', error);
    res.status(500).json({ error: 'Error creating listings' });
  }
}

