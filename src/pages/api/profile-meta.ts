// pages/api/profile-meta.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db';

// Sanitize and truncate bio for metadata
function sanitizeAndTruncate(text: string, maxLength: number): string {
  if (!text) return '';
  const plainText = text.replace(/<\/?[^>]+(>|$)/g, '').trim();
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
      `SELECT name, profession, bio, profile_image_url, cover_image_url, youtube_url, id 
       FROM users 
       WHERE slug = $1 
       LIMIT 1`,
      [slug]
    );

    if (!result.rows.length) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    const { name, profession, bio, profile_image_url, cover_image_url, youtube_url, id } =
      result.rows[0];

    res.status(200).json({
      id,
      name,
      profession,
      bio: sanitizeAndTruncate(bio, 160) || null,
      profile_image_url: profile_image_url || null,
      cover_image_url: cover_image_url || null,
      youtube_url: youtube_url || null,
    });
  } catch (error) {
    console.error('Error in profile-meta API:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
