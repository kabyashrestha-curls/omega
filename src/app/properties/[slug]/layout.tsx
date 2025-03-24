import React from 'react';
import Head from 'next/head';

// Utility function to convert a slug to camel case
function toCamelCase(text: string): string {
  if (!text) return ''; // Safely handle undefined or null text
  return text
    .split('-') // Split slug into words by hyphen
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // Capitalize each word
    .join(' '); // Join them back with spaces
}

// Default fallback values
const DEFAULT_IMAGE = 'https://www.ktmguide.com.np/static/images/og-image.jpg';
const DEFAULT_DESCRIPTION = 'Explore the best attractions in Nepal with Ktmguide - Rewarding Journeys.';

// Fetch dynamic content (image and description) from the API
async function fetchDynamicContent(slug: string): Promise<{ imageUrl: string | null; description: string | null }> {
  try {
    const response = await fetch(`https://www.ktmguide.com.np/api/get-dynamic-image?slug=${slug}`);
    const data = await response.json();
    if (response.ok) {
      console.log('Fetched dynamic content:', data); // Log dynamic content for debugging
      return {
        imageUrl: data.imageUrl || null,
        description: data.description || null,
      };
    } else {
      console.error('Error fetching dynamic content:', data.error || 'Unknown error');
      return { imageUrl: null, description: null };
    }
  } catch (error) {
    console.error('Error fetching dynamic content:', error);
    return { imageUrl: null, description: null };
  }
}

// Layout component with dynamic description and image (with structured data)
export default async function Layout({
  children,
  params, // params are automatically passed in for dynamic routes
}: {
  children: React.ReactNode;
  params: { slug: string };
}) {
  const { slug } = params;
  const dynamicTitle = toCamelCase(slug);

  // Fetch dynamic content
  const dynamicContent = await fetchDynamicContent(slug);
  const description = dynamicContent.description || DEFAULT_DESCRIPTION;
  const imageUrl = dynamicContent.imageUrl || DEFAULT_IMAGE;

  // Dynamically generate JSON-LD using existing variables
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: dynamicTitle,
    description,
    image: imageUrl,
    url: `https://www.ktmguide.com.np/${slug}`,
  };

  return (
    <>
      <Head>
        <title>{dynamicTitle}</title>
        <meta name="description" content={description} key="desc" />
        {/* Open Graph */}
        <meta property="og:title" content={dynamicTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={`https://www.ktmguide.com.np/${slug}`} />
        <meta property="og:image" content={imageUrl} />
        {/* Twitter */}
        <meta name="twitter:title" content={dynamicTitle} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={imageUrl} />
      </Head>

      <div className="child-layout-wrapper bg-gray-50">
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </div>
    </>
  );
}

// Dynamic metadata generation (outside the Layout component)
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const slug = params.slug || ''; // Default to empty string if slug is missing
  const dynamicTitle = toCamelCase(slug); // Convert slug to title

  // Fetch dynamic content
  const dynamicContent = await fetchDynamicContent(slug);
  const dynamicImage = dynamicContent.imageUrl || DEFAULT_IMAGE;
  const dynamicDescription = dynamicContent.description || DEFAULT_DESCRIPTION;

  return {
    title: dynamicTitle,
    description: dynamicDescription,
    openGraph: {
      title: dynamicTitle,
      description: dynamicDescription,
      type: 'website',
      url: `https://www.ktmguide.com.np/${slug}`,
      images: [
        {
          url: dynamicImage,
          width: 1200,
          height: 630,
          alt: `${dynamicTitle} - Ktmguide`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: dynamicTitle,
      description: dynamicDescription,
      images: [dynamicImage],
    },
  };
}
