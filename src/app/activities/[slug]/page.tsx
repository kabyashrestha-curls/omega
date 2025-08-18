"use client";

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Head from 'next/head';

import 'react-image-gallery/styles/css/image-gallery.css';
import ImageSection from '../../../components/ImageSection';
import FeaturesSection from '@/components/FeaturesSection';
import DescriptionSection from '@/components/DescriptionSection';
import YouTubeSection from '@/components/YoutubeSection';
import ItinerarySection from '@/components/ItinerarySection';
import PackageExcludesSection from '@/components/PackageExcludesSection';
import PackageIncludesSection from '@/components/PackageIncludesSection';
import BookingComponent from '@/components/BookingComponent';
import ListingBreadcrumbs from '@/components/ListingBreadcrumbs';


interface Activity {
  title: string;
  activities: string;
  maxElevation: string;
}

interface Listing {
  id: number;
  title: string;
  description: string;
  image_urls: string[];
  created_at: string;
  address: string;
  contact: string;
  backlink?: string;
  categories: string;
  user_id: number;
  duration?: string;
  price?: string;
  max_elevation?: string;
  youtube_link?: string;
  itinerary?: string;
  package_includes?: string[];
  package_excludes?: string[];

}

const ListingDetail: React.FC<{ params: { slug: string } }> = ({ params }) => {
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false); // State for login status
  const router = useRouter();
  const { slug } = params;

  useEffect(() => {
    // Check if the user is logged in (for example, by checking localStorage or cookies)
    const token = localStorage.getItem('token'); // Adjust according to your authentication method
    setIsLoggedIn(!!token); // If token exists, set isLoggedIn to true

    const fetchListingDetail = async () => {
      try {
        const res = await fetch(`/api/get-listing-by-slug/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setListing(data);
        } else {
          throw new Error('Listing not found');
        }
      } catch (error) {
        console.error('Error fetching listing detail:', error);
        router.push('/dashboard/manage-listings');
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchListingDetail();
    }
  }, [slug, router]);

  const parseItinerary = (itineraryData: any): Activity[] => {
    try {
      if (Array.isArray(itineraryData)) {
        return itineraryData.map((item: any) => ({
          title: item.title,
          activities: item.activities,
          maxElevation: item.maxElevation,
        }));
      } else {
        console.error('Invalid itinerary data: not an array');
        return [];
      }
    } catch (error) {
      console.error('Error parsing itinerary:', error);
      return [];
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="spinner" aria-label="Loading..."></div> {/* Spinner component */}
      </div>
    );
  }

  if (!listing) {
    return <p>Error loading listing. Please try again later.</p>;
  }

  // Prepare images for the gallery
  const images = listing.image_urls.map((imageUrl) => ({
    original: imageUrl,
    thumbnail: imageUrl,
  }));
  const itinerary = parseItinerary(listing.itinerary);

  return (
    <>
      <Head>
        <title>{listing.title} - Your Site Name</title>
        <meta name="description" content={listing.description} />
        <meta property="og:title" content={listing.title} />
        <meta property="og:description" content={listing.description} />
        <meta property="og:image" content={listing.image_urls[0] || '/default-image.jpg'} />
        <meta property="og:url" content={`https://ktmguide.com.np/listings/${slug}`} />
        <link rel="canonical" href={`https://ktmguide.com.np/listings/${slug}`} />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              name: listing.title,
              description: listing.description,
              image: listing.image_urls,
              url: `https://ktmguide.com.np/listings/${slug}`,
              offers: {
                "@type": "Offer",
                price: listing.price,
                priceCurrency: "NPR",
                itemCondition: "https://schema.org/NewCondition",
                availability: "https://schema.org/InStock",
              },
            }),
          }}
        />
      </Head>

      <section>
        {/* Breadcrumbs */}
        <ListingBreadcrumbs
          listingTitle={listing.title}
          category={listing.categories}
          listingType="activity"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 ">
          <div className="col-span-2 bg-slate-300 ">
            <div className="max-w-full mx-auto shadow-lg">
              <ImageSection images={images} title={listing.title} />
              <FeaturesSection
                duration={listing.duration}
                price={listing.price}
                maxElevation={listing.max_elevation}
              />
              <DescriptionSection description={listing.description} />
            </div>

            {listing.youtube_link && (
              <YouTubeSection youtubeLink={listing.youtube_link} />
            )}
            {listing.itinerary && (
              <ItinerarySection itinerary={itinerary} />
            )}
            {listing.package_includes && (
              <PackageIncludesSection packageIncludes={listing.package_includes} />
            )}
            {listing.package_excludes && (
              <PackageExcludesSection packageExcludes={listing.package_excludes} />
            )}
          </div>
          <div className="col-span-1 bg-slate-700 p-3">
            <BookingComponent
              price={listing.price}
              duration={listing.duration ? parseInt(listing.duration) : 1}
              title={listing.title}
              isLoggedIn={isLoggedIn}
              slug={slug} // Use the slug from the listing object
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default ListingDetail;
