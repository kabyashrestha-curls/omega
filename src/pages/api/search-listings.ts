// pages/api/search-listings.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db'; // Ensure this points to your DB connection utility

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const { query: searchQuery } = req.query;

  if (!searchQuery || typeof searchQuery !== 'string') {
    return res.status(400).json({ error: 'Invalid query' });
  }

  try {
    const result = await query(
      `SELECT id, title, slug, image_urls, description FROM lists WHERE title ILIKE $1`,
      [`%${searchQuery}%`]
    );

    const listings = result.rows.map((row) => ({
      id: row.id,
      title: row.title,
      slug: row.slug,
      firstImage: row.image_urls ? row.image_urls[0] : null, // Take the first image if available
      description: row.description
    }));
    console.log('API Listings with Descriptions:', listings);
    res.status(200).json(listings);
    
  } catch (error) {
    console.error('Error searching listings:', error);
    res.status(500).json({ error: 'Error searching listings' });
  }
};
