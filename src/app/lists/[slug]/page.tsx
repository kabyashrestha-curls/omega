"use client";

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import 'react-image-gallery/styles/css/image-gallery.css';
import ImageSection from '../../../components/ImageSection';
import DescriptionSection from '@/components/DescriptionSection';
import YouTubeSection from '@/components/YoutubeSection';
import MapSection from '@/components/MapSection';
import NearbyListings from '@/components/NearbyListings';
import ListingContactForm from '@/components/ListingContactForm';
import ListingBreadcrumbs from '@/components/ListingBreadcrumbs';
import { FaInfoCircle, FaEnvelope, FaUtensils, FaShoppingBag, FaBed, FaCar, FaHiking, FaBell, FaBox, FaSun } from 'react-icons/fa';

import FeaturedLists from '@/components/FeaturedListsSidebar';
import CategorySection from '@/components/CategorySection';
import PhoneNumberSection from '@/components/PhoneNumberSection';
import UserProfile from '@/components/UserProfile';
import WebsiteLinkSection from '@/components/WebsiteLinkSection';

interface List {
  user_image_url: string | undefined;
  title: string;
  description: string;
  image_urls: string[];
  created_at: string;
  address: string;
  latitude: number;
  longitude: number;
  category: string;
  youtube_link?: string;
  phone_number: string;
  contact_email: string;
  website_link: string;
  slug: string;
  id: number;
  user_id: number;
  distance?: number;
}

const ListDetail: React.FC<{ params: { slug: string } }> = ({ params }) => {
  const [listing, setListing] = useState<List | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userName, setUserName] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userProfileImage, setUserProfileImage] = useState<string | undefined>(undefined);
  const [nearbyListings, setNearbyListings] = useState<List[]>([]);
  const router = useRouter();
  const { slug } = params;
  const [activeTab, setActiveTab] = useState('details');

  // Categories with icons
  const categories = [
    { id: 12, name: 'Restaurants', slug: 'restaurants', icon: <FaUtensils /> },
    { id: 13, name: 'Shopping', slug: 'shopping', icon: <FaShoppingBag /> },
    { id: 16, name: 'Accommodation', slug: 'accommodation', icon: <FaBed /> },
    { id: 24, name: 'Transportation', slug: 'transportation', icon: <FaCar /> },
    { id: 32, name: 'Activities', slug: 'activities', icon: <FaHiking /> },
    { id: 33, name: 'Events', slug: 'events', icon: <FaBell /> },
    { id: 35, name: 'Misc', slug: 'misc', icon: <FaBox /> },
    { id: 37, name: 'Attractions', slug: 'attractions', icon: <FaSun /> },
  ];

  // Function to get category by slug
  const getCategory = (slug: string) => {
    const category = categories.find((cat) => cat.slug === slug);
    return category || null;
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);

    const fetchListingDetail = async () => {
      try {
        const res = await fetch(`/api/get-list-by-slug/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setListing(data);
          // Fetch user profile after listing data is available
          fetchUserProfile(data.user_id);
          // Fetch nearby listings
          fetchNearbyListings(data.latitude, data.longitude, data.id);
        } else {
          throw new Error('Listing not found');
        }
      } catch (error) {
        console.error('Error fetching listing detail:', error);
        router.push('/dashboard/manage-lists');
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
        } else {
          console.warn('User profile data could not be retrieved');
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
      }
    };

    const fetchNearbyListings = async (latitude: number, longitude: number, currentId: number) => {
      try {
        const res = await fetch('/api/get-all-lists');
        if (res.ok) {
          const data: List[] = await res.json();
          const sortedNearbyListings = getNearbyListings(data.filter((list) => list.id !== currentId), latitude, longitude);
          setNearbyListings(sortedNearbyListings);
        }
      } catch (error) {
        console.error('Error fetching nearby listings:', error);
      }
    };

    const getNearbyListings = (listings: List[], latitude: number, longitude: number) => {
      const toRad = (value: number) => (value * Math.PI) / 180;

      return listings
        .map((otherListing) => {
          const R = 6371;
          const dLat = toRad(otherListing.latitude - latitude);
          const dLon = toRad(otherListing.longitude - longitude);
          const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRad(latitude)) * Math.cos(toRad(otherListing.latitude)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
          const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
          const distance = R * c;
          return { ...otherListing, distance };
        })
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 5);
    };

    if (slug) {
      fetchListingDetail();
    }
  }, [slug, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="spinner" aria-label="Loading..."></div>
      </div>
    );
  }

  if (!listing) {
    return <p>Error loading listing. Please try again later.</p>;
  }

  const images = listing.image_urls.map((imageUrl) => ({
    original: `${imageUrl}`, // Prepend the base URL
    thumbnail: `${imageUrl}`, // Prepend the base URL
  }));

  const category = getCategory(listing.category);

  return (
    <section>
      {/* Breadcrumbs */}
      <ListingBreadcrumbs
        listingTitle={listing.title}
        category={listing.category}
        listingType="list"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 ">
        {/* Left Section */}
        <div className="col-span-2 bg-slate-200 shadow-md">
          <div className="max-w-full mx-auto shadow-lg">
            <ImageSection images={images} title={listing.title} />
            <DescriptionSection description={listing.description} />
          </div>
          {listing.youtube_link && <YouTubeSection youtubeLink={listing.youtube_link} />}
          <MapSection latitude={listing.latitude} longitude={listing.longitude} />
        </div>

        {/* Right Section */}
        <div className="col-span-1 bg-slate-800 p-6 text-white shadow-lg">
          <UserProfile userName={userName} userProfileImage={userProfileImage} />

          <div className="flex space-x-4 mb-4">
            <button
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${activeTab === 'details' ? 'bg-sky-600' : 'bg-slate-700'} hover:bg-sky-500`}
              onClick={() => setActiveTab('details')}
            >
              <FaInfoCircle className="text-xl" />
              <span>Details</span>
            </button>

            {listing.contact_email && listing.contact_email !== "null" && (
              <button
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${activeTab === 'contact' ? 'bg-sky-600' : 'bg-slate-700'} hover:bg-sky-500`}
                onClick={() => setActiveTab('contact')}
              >
                <FaEnvelope className="text-xl" />
                <span>Contact</span>
              </button>
            )}
          </div>

          <div className="space-y-4">
            {activeTab === 'details' && (
              <>
                <CategorySection category={category} />
                {listing.website_link && <WebsiteLinkSection websiteLink={listing.website_link} />}
                {listing.phone_number && <PhoneNumberSection isLoggedIn={isLoggedIn} phoneNumber={listing.phone_number} />}
              </>
            )}
            {activeTab === 'contact' && listing.contact_email && listing.contact_email !== "null" && (
              <ListingContactForm recipientEmail={listing.contact_email} />
            )}
          </div>

          <NearbyListings listings={nearbyListings} />
          <FeaturedLists />
        </div>
      </div>
    </section>
  );
};

export default ListDetail;
