"use client"
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import 'react-image-gallery/styles/css/image-gallery.css';

import ImageSection from '@/components/ImageSection';
import DescriptionSection from '@/components/DescriptionSection';
import YouTubeSection from '@/components/YoutubeSection';
import MapSection from '@/components/MapSection';
import NearbyProperties from '@/components/NearbyProperties';
import ReportModal from '@/components/ReportModal';

import PropertySidebar from '@/components/PropertySidebar';

import { FaCity } from 'react-icons/fa';
import BookmarkButton from './BookMarkButton';

interface Property {
  property_type: any;
  updated_at: any;
  transaction_type: string;
  location: string;
  user_image_url: string | undefined;
  title: string;
  description: string;
  images: string[];
  created_at: string;
  address: string;
  latitude: number;
  longitude: number;
  category: string;
  video_link?: string;
  phone_number: string;
  contact_email: string;
  price: number;
  area: number;
  slug: string;
  id: number;
  user_id: number;
  distance?: number;
}

const PropertyDetail: React.FC<{ slug: string }> = ({ slug }) => {
  const [listing, setListing] = useState<Property | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userName, setUserName] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userPhone, setUserPhone] = useState<string | null>(null);
  const [userProfileImage, setUserProfileImage] = useState<string | undefined>(undefined);
  const [nearbyListings, setNearbyListings] = useState<Property[]>([]);
  const [showReportModal, setShowReportModal] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const router = useRouter();

  // Categories with icons
  const categories = [
    { id: 12, name: 'Restaurants', slug: 'restaurants', icon: <FaCity /> },
  ];

  const getCategory = (slug: string) => categories.find(cat => cat.slug === slug) || null;

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);

    const fetchListingDetail = async () => {
      try {
        const res = await fetch(`/api/get-property-by-slug/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setListing(data);

          fetchUserProfile(data.user_id);
          fetchNearbyListings(data.latitude, data.longitude, data.id);
        } else {
          throw new Error('Listing not found');
        }
      } catch (error) {
        console.error('Error fetching listing detail:', error);
        // Do not redirect, just show error
      } finally {
        setLoading(false);
      }
    };

    const fetchUserProfile = async (userId: number) => {
      try {
        const res = await fetch(`/api/get-listing-user?userId=${userId}`);
        if (res.ok) {
          const data = await res.json();
          setUserName(data.name || "");
          setUserProfileImage(data.profile_image_url);
          setUserEmail(data.email || "");
          setUserPhone(data.phone || "");
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
      }
    };

    const fetchNearbyListings = async (latitude: number, longitude: number, currentId: number) => {
      try {
        const res = await fetch('/api/get-all-properties');
        if (res.ok) {
          const data: Property[] = await res.json();
          const nearby = getNearbyListings(data.filter(list => list.id !== currentId), latitude, longitude);
          setNearbyListings(nearby);
        }
      } catch (error) {
        console.error('Error fetching nearby listings:', error);
      }
    };

    const getNearbyListings = (listings: Property[], latitude: number, longitude: number) => {
      const toRad = (v: number) => (v * Math.PI) / 180;
      return listings
        .map(l => {
          const R = 6371;
          const dLat = toRad(l.latitude - latitude);
          const dLon = toRad(l.longitude - longitude);
          const a =
            Math.sin(dLat / 2) ** 2 +
            Math.cos(toRad(latitude)) * Math.cos(toRad(l.latitude)) * Math.sin(dLon / 2) ** 2;
          const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
          const distance = R * c;
          return { ...l, distance };
        })
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 5);
    };

    if (slug) fetchListingDetail();
  }, [slug, router]);

  if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="spinner" aria-label="Loading..."></div></div>;
  if (!listing) return <p>Error loading listing. Please try again later.</p>;

  const images = listing.images.map(url => ({ original: url, thumbnail: url }));
  const category = getCategory(listing.category);

  return (
    <section>
      <div className="relative">
        <BookmarkButton
          propertyId={listing.id}
          isLoggedIn={isLoggedIn}
          initialBookmarked={true} // ← all properties here are already bookmarked
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* Left Section */}
        <div className="col-span-2 bg-slate-200 shadow-md">
          <div className="max-w-full mx-auto shadow-lg">
            <ImageSection images={images} title={listing.title} />
            <DescriptionSection description={listing.description} />
          </div>
          {listing.video_link && <YouTubeSection youtubeLink={listing.video_link} />}
          <MapSection latitude={listing.latitude} longitude={listing.longitude} />
        </div>

        {/* Right Section → Replace with PropertySidebar */}
        <div className="col-span-1">
          <PropertySidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            listing={listing}
            userPhone={userPhone}
            userEmail={userEmail}
            isLoggedIn={isLoggedIn}
            userName={userName}        // ← Add this line
            category={category}
            nearbyListings={nearbyListings}
          />

        </div>
      </div>

      {listing && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Residence',
              name: listing.title,
              description: listing.description,
              image: listing.images?.[0] || 'https://omegarealhomes.com/uploads/default-property.jpg',
              url: `https://omegarealhomes.com/properties/${listing.slug}`,
              address: {
                '@type': 'PostalAddress',
                addressLocality: listing.location,
                streetAddress: listing.address,
                addressCountry: 'NP',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: listing.latitude,
                longitude: listing.longitude,
              },
              price: listing.price,
              floorSize: {
                '@type': 'QuantitativeValue',
                value: listing.area,
                unitCode: 'MTK',
              },
              datePosted: listing.created_at,
            }),
          }}
        />
      )}

      {showReportModal && (
        <ReportModal
          propertyId={listing.id}
          propertyTitle={listing.title}
          onClose={() => setShowReportModal(false)}
        />
      )}
    </section>
  );
};

export default PropertyDetail;
