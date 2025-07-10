import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db';

const BASE_URL = 'https://omegarealhomes.com';

// Sanitize HTML and truncate
function sanitizeAndTruncate(description: string, maxLength: number): string {
  if (!description) return '';
  const plainText = description.replace(/<\/?[^>]+(>|$)/g, '').trim();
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
    const result = await query(
      `SELECT images, description FROM properties WHERE slug = $1 LIMIT 1`,
      [slug]
    );

    if (!result.rows.length) {
      return res.status(404).json({ error: 'No matching slug found' });
    }

    const { images, description } = result.rows[0];

   

    // Since images is jsonb, it should already be an array
    const imagesArray: string[] = Array.isArray(images) ? images : [];

    const sanitizedDescription = sanitizeAndTruncate(description, 160);

    const imageUrl = imagesArray.length > 0 ? imagesArray[0] : null;

    res.status(200).json({
      imageUrl,
      description: sanitizedDescription || null,
    });
  } catch (error) {
    console.error('Error in property-meta API:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
