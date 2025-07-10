// pages/api/sitemap.xml.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db';

export default async (req: NextApiRequest, res: NextApiResponse) => {
  res.setHeader('Content-Type', 'text/xml');

  try {
    // Fetch all listings from your database
    const result = await query('SELECT slug, updated_at FROM properties');
    const listings = result.rows;

    // Generate the XML for the sitemap
    const baseUrl = 'https://omegarealhomes.com';

    if (listings.length === 0) {
      res.status(404).send('No properties found');
      return;
    }

    const sitemapEntries = listings
      .map(listing => `
        <url>
          <loc>${baseUrl}/properties/${listing.slug}</loc>
          <lastmod>${listing.updated_at ? new Date(listing.updated_at).toISOString() : new Date().toISOString()}</lastmod>
          <changefreq>weekly</changefreq>
          <priority>0.8</priority>
        </url>
      `)
      .join('');

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        ${sitemapEntries}
      </urlset>`;

    res.status(200).send(sitemap);
  } catch (error) {
    console.error('Error generating sitemap:', error);
    res.status(500).send('Error generating sitemap');
  }
};
