import { NextResponse } from 'next/server';

const BASE_URL = 'https://omegarealhomes.com';

export async function GET() {
  try {
    const res = await fetch(`${BASE_URL}/api/sitemap.xml`, {
      headers: {
        Accept: 'application/xml',
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      console.error('Failed to fetch sitemap from API:', res.statusText);
      return new NextResponse('Error fetching sitemap from API', { status: 500 });
    }

    const xml = await res.text();

    // Safety check to ensure valid XML
    if (!xml.trim().startsWith('<?xml')) {
      console.error('API returned invalid XML:', xml.slice(0, 100));
      return new NextResponse('Invalid XML received', { status: 500 });
    }

    return new NextResponse(xml, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml',
      },
    });
  } catch (error) {
    console.error('Error in GET /sitemap.xml:', error);
    return new NextResponse('Internal server error', { status: 500 });
  }
}
