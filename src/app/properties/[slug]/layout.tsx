// app/properties/[slug]/layout.tsx

import { ReactNode } from 'react';
import { Metadata } from 'next';

const BASE_URL = 'https://omegarealhomes.com';
const DEFAULT_IMAGE = `${BASE_URL}/uploads/omega-realestate.png`;
const DEFAULT_DESCRIPTION =
  'Discover homes, lands, and real estate services in Nepal. Omega Real Homes makes buying and selling simple and free.';

// Helper
function toTitleCase(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

async function fetchPropertyMeta(slug: string) {
  try {
    const res = await fetch(`${BASE_URL}/api/property-meta?slug=${slug}`, {
      cache: 'no-store',
    });
    if (!res.ok) throw new Error('Invalid response');
    return await res.json();
  } catch (err) {
    console.error('Error fetching metadata:', err);
    return null;
  }
}

// ✅ Proper metadata export
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const slug = params.slug;
  const url = `${BASE_URL}/properties/${slug}`;
  const data = await fetchPropertyMeta(slug);

  const title = data?.title || toTitleCase(slug);
  const description = data?.description || DEFAULT_DESCRIPTION;
  const image = data?.imageUrl || DEFAULT_IMAGE;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${title} - Omega Real Homes`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export default function PropertyLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <div className="bg-white text-gray-800">{children}</div>;
}
