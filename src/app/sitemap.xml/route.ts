import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

const BASE_URL = 'https://omegarealhomes.com';

export async function GET() {
  try {
    const result = await query('SELECT slug, updated_at FROM properties');
    const listings = result.rows || [];

    if (!listings.length) {
      return new NextResponse('No properties', { status: 404 });
    }

    const sitemapEntries = listings
      .map((listing: any) => `
        <url>
          <loc>${BASE_URL}/properties/${listing.slug}</loc>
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

    return new NextResponse(sitemap, {
      status: 200,
      headers: { 'Content-Type': 'application/xml' },
    });
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return new NextResponse('Internal server error', { status: 500 });
  }
}
