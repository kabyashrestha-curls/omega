// app/properties/[slug]/layout.tsx

import Head from 'next/head';
import React from 'react';

// Helper to convert slug to a readable title
function toTitleCase(slug: string): string {
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Fallback values
const DEFAULT_IMAGE = 'https://omegarealhomes.com/uploads/default-property.jpg';
const DEFAULT_DESCRIPTION = 'Discover homes, lands, and real estate services in Nepal. Omega Real Homes makes buying and selling simple and free.';

// Fetch metadata from backend API
async function fetchPropertyMeta(slug: string): Promise<{
  title?: string;
  description?: string;
  image?: string;
}> {
  try {
    const res = await fetch(`https://omegarealhomes.com/api/property-meta?slug=${slug}`, {
      cache: 'no-store',
    });
    if (!res.ok) throw new Error('Failed to fetch');
    const data = await res.json();
    return {
      title: data.title,
      description: data.description,
      image: data.image,
    };
  } catch (err) {
    console.error(`Error fetching metadata for ${slug}:`, err);
    return {};
  }
}

export default async function PropertyLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { slug: string };
}) {
  const { slug } = params;
  const { title, description, image } = await fetchPropertyMeta(slug);
  const finalTitle = title || toTitleCase(slug);
  const finalDescription = description || DEFAULT_DESCRIPTION;
  const finalImage = image || DEFAULT_IMAGE;
  const pageUrl = `https://omegarealhomes.com/properties/${slug}`;

  // Schema.org structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Residence',
    name: finalTitle,
    description: finalDescription,
    image: finalImage,
    url: pageUrl,
  };

  return (
    <>
      <Head>
        <title>{finalTitle}</title>
        <meta name="description" content={finalDescription} />
        <meta property="og:title" content={finalTitle} />
        <meta property="og:description" content={finalDescription} />
        <meta property="og:image" content={finalImage} />
        <meta property="og:url" content={pageUrl} />
        <meta name="twitter:title" content={finalTitle} />
        <meta name="twitter:description" content={finalDescription} />
        <meta name="twitter:image" content={finalImage} />
      </Head>

      {/* Main content */}
      <div className="bg-white text-gray-800">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </div>
    </>
  );
}
