// pages/api/property-meta.ts 

import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db'; // Your custom DB query function

// Sanitize HTML and truncate text safely
function sanitizeAndTruncate(description: string, maxLength: number): string {
  if (!description) return '';

  // Remove HTML tags and trim whitespace
  const plainText = description.replace(/<\/?[^>]+(>|$)/g, '').trim();

  // Truncate and add ellipsis if longer than maxLength
  return plainText.length > maxLength
    ? plainText.slice(0, maxLength).trim() + '...'
    : plainText;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query;

  if (!slug || typeof slug !== 'string') {
    return res.status(400).json({ error: 'Slug is required and must be a string' });
  }

  try {
    // Query the DB for the property by slug
    const result = await query(
      `SELECT images, description FROM properties WHERE slug = $1 LIMIT 1`,
      [slug]
    );

    if (!result.rows.length) {
      return res.status(404).json({ error: 'No matching slug found' });
    }

    const { image_urls: imageUrls, description } = result.rows[0];

    // Sanitize & truncate description to 160 chars max
    const sanitizedDescription = sanitizeAndTruncate(description, 160);

    // Return first image (if exists) and sanitized description
    res.status(200).json({
      imageUrl: imageUrls && imageUrls.length > 0 ? imageUrls[0] : null,
      description: sanitizedDescription || null,
    });
  } catch (error) {
    console.error('Error in property-meta API:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
