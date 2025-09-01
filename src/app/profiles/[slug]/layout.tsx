// app/profiles/[slug]/layout.tsx
import { ReactNode } from 'react';
import { Metadata } from 'next';

const BASE_URL = 'https://omegarealhomes.com';
const DEFAULT_IMAGE = `${BASE_URL}/uploads/omega-realestate.png`;
const DEFAULT_DESCRIPTION =
  'Discover trusted real estate profiles in Nepal. Omega Real Homes helps you connect with agents, engineers, and experts.';

function toTitleCase(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

async function fetchProfileMeta(slug: string) {
  try {
    const res = await fetch(`${BASE_URL}/api/profile-meta?slug=${slug}`, {
      cache: 'no-store',
    });
    if (!res.ok) throw new Error('Invalid response');
    return await res.json();
  } catch (err) {
    console.error('Error fetching profile metadata:', err);
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const slug = params.slug;
  const url = `${BASE_URL}/profiles/${slug}`;
  const data = await fetchProfileMeta(slug);

  const name = data?.name || toTitleCase(slug);
  const profession = data?.profession ? ` (${data.profession})` : '';
  const title = `${name}${profession}`;
  const description = data?.bio || DEFAULT_DESCRIPTION;

  // Prefer cover > profile > default
  const image =
    data?.cover_image_url || data?.profile_image_url || DEFAULT_IMAGE;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'profile',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${name} - ${profession || 'Profile'} | Omega Real Homes`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    other: {
      // Extra SEO hints
      'profile:first_name': name.split(' ')[0],
      'profile:last_name': name.split(' ').slice(1).join(' '),
      'og:site_name': 'Omega Real Homes',
      ...(data?.youtube_url ? { 'og:video': data.youtube_url } : {}),
    },
  };
}

export default function ProfileLayout({ children }: { children: ReactNode }) {
  return <div className="bg-white text-slate-800">{children}</div>;
}
