import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db'; // Using your custom query function

// Utility to sanitize and truncate text
function sanitizeAndTruncate(description: string, maxLength: number): string {
  // Remove HTML tags
  const plainText = description.replace(/<\/?[^>]+(>|$)/g, '').trim();

  // Truncate to maxLength and append ellipsis if needed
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
    // Fetch image URLs and description from the database
    const fetchResult = await query(
      `SELECT image_urls, description FROM lists WHERE slug = $1 LIMIT 1`,
      [slug]
    );

    if (fetchResult.rows.length === 0) {
      return res.status(404).json({ error: 'No matching slug found in the database' });
    }

    const { image_urls: imageUrls, description } = fetchResult.rows[0];

    // Sanitize and truncate the description
    const sanitizedDescription = description
      ? sanitizeAndTruncate(description, 160) // Limit description to 160 characters
      : null;

    // Return the first image URL and sanitized description
    res.status(200).json({
      imageUrl: imageUrls?.[0] || null, // Return the first image URL, if available
      description: sanitizedDescription,
    });
  } catch (error) {
    console.error('Error handling dynamic content:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
