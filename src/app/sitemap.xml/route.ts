import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

const BASE_URL = 'https://omegarealhomes.com';

// List of static pages
const STATIC_PAGES = [
  'about',
  'find-properties',
  'profiles',
  'add-property',
  'contact',
  'terms',
  'cookie-settings',
  'privacy-policy',
];

export async function GET() {
  try {
    // Fetch properties
    const propertyResult = await query('SELECT slug, updated_at FROM properties');
    const properties = propertyResult.rows || [];

    // Fetch profiles (users)
    const profileResult = await query('SELECT slug, updated_at FROM users');
    const profiles = profileResult.rows || [];

    if (!properties.length && !profiles.length && !STATIC_PAGES.length) {
      return new NextResponse('No sitemap data found', { status: 404 });
    }

    // Build sitemap entries for properties
    const propertyEntries = properties
      .filter((p: any) => p.slug)
      .map(
        (p: any) => `
        <url>
          <loc>${BASE_URL}/properties/${p.slug}</loc>
          <lastmod>${p.updated_at ? new Date(p.updated_at).toISOString() : new Date().toISOString()}</lastmod>
          <changefreq>weekly</changefreq>
          <priority>0.8</priority>
        </url>`
      )
      .join('');

    // Build sitemap entries for profiles
    const profileEntries = profiles
      .filter((u: any) => u.slug && u.slug.trim())
      .map(
        (u: any) => `
        <url>
          <loc>${BASE_URL}/profiles/${u.slug}</loc>
          <lastmod>${
            u.updated_at ? new Date(u.updated_at).toISOString() : new Date().toISOString()
          }</lastmod>
          <changefreq>monthly</changefreq>
          <priority>0.5</priority>
        </url>`
      )
      .join('');

    // Build sitemap entries for static pages
    const staticEntries = STATIC_PAGES.map(
      (page) => `
      <url>
        <loc>${BASE_URL}/${page}</loc>
        <lastmod>${new Date().toISOString()}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.6</priority>
      </url>`
    ).join('');

    // Combine all entries
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        ${propertyEntries}
        ${profileEntries}
        ${staticEntries}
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
