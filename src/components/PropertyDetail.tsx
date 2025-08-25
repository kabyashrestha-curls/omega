

"use client"
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import 'react-image-gallery/styles/css/image-gallery.css';
import ImageSection from '@/components/ImageSection';
import DescriptionSection from '@/components/DescriptionSection';
import YouTubeSection from '@/components/YoutubeSection';
import MapSection from '@/components/MapSection';
import NearbyProperties from '@/components/NearbyProperties';
import ListingContactForm from '@/components/ListingContactForm';
import BookmarkButton from '@/components/BookmarkButton';
import ReportModal from '@/components/ReportModal';
import { trackPropertyView } from '@/utils/analytics';
import { FaInfoCircle, FaEnvelope, FaCity, FaLocationArrow, FaDollarSign, FaExchangeAlt, FaRulerCombined, FaCalendarAlt, FaVideo, FaArchive, FaPhoneSquareAlt, FaFlag, FaBookmark, FaRegBookmark, FaExclamationTriangle, FaHeart, FaRegHeart } from 'react-icons/fa';

import CategorySection from '@/components/CategorySection';
import PhoneNumberSection from '@/components/PhoneNumberSection';
import UserProfile from '@/components/UserProfile';
import LatestProfessionals from '@/components/LatestProfessionals';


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
  const router = useRouter();

  const [activeTab, setActiveTab] = useState('details');

  // Categories with icons
  const categories = [
    { id: 12, name: 'Restaurants', slug: 'restaurants', icon: <FaCity /> },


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
        const res = await fetch(`/api/get-property-by-slug/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setListing(data);

          // Track property view
          trackPropertyView(data.id.toString(), data.title);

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
          setUserPhone(data.phone || "");
        } else {
          console.warn('User profile data could not be retrieved');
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
          const sortedNearbyListings = getNearbyListings(data.filter((list) => list.id !== currentId), latitude, longitude);
          setNearbyListings(sortedNearbyListings);
        }
      } catch (error) {
        console.error('Error fetching nearby listings:', error);
      }
    };

    const getNearbyListings = (listings: Property[], latitude: number, longitude: number) => {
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

  const images = listing.images.map((imageUrl) => ({
    original: `${imageUrl}`, // Prepend the base URL
    thumbnail: `${imageUrl}`, // Prepend the base URL
  }));

  const category = getCategory(listing.category);

  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-3 ">
        {/* Left Section */}
        <div className="col-span-2 bg-slate-200 shadow-md">
          <div className="max-w-full mx-auto shadow-lg">
            <ImageSection
              images={images}
              title={listing.title}
              bookmarkButton={
                <div className="flex items-center">
                  {isLoggedIn ? (
                    <BookmarkButton
                      property={{
                        id: listing.id,
                        title: listing.title,
                        description: listing.description,
                        price: listing.price,
                        location: listing.location,
                        area: listing.area,
                        images: listing.images,
                        slug: listing.slug,
                        category: listing.category,
                        property_type: listing.property_type,
                        transaction_type: listing.transaction_type,
                      }}
                      size="lg"
                      showText={false}
                    />
                  ) : (
                    <div
                      className="w-12 h-12 bg-white text-gray-600 hover:bg-gray-50 border border-gray-300 p-1.5 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
                      onClick={() => alert('Please login to save properties')}
                      title="Login to save properties"
                    >
                      <FaRegHeart className="h-5 w-5" />
                    </div>
                  )}
                </div>
              }
              reportButton={
                <div
                  className="w-12 h-12 bg-white text-yellow-500 hover:bg-yellow-50 border border-gray-300 p-1.5 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer hover:text-red-600"
                  onClick={() => setShowReportModal(true)}
                  title="Report this property"
                >
                  <FaExclamationTriangle className="h-5 w-5" />
                </div>
              }
            />
            <DescriptionSection description={listing.description} />
          </div>
          {listing.video_link && <YouTubeSection youtubeLink={listing.video_link} />}
          <MapSection latitude={listing.latitude} longitude={listing.longitude} />
        </div>

        {/* Right Section */}
        <div className="col-span-1 bg-slate-800 p-6 text-white shadow-lg">
          <UserProfile userName={userName} userProfileImage={userProfileImage} />

          {/* Bookmark Button */}
          <div className="mb-6 flex justify-center">
            <BookmarkButton
              property={{
                id: listing.id,
                title: listing.title,
                description: listing.description,
                price: listing.price,
                location: listing.location,
                area: listing.area,
                images: listing.images,
                slug: listing.slug,
                category: listing.category,
                property_type: listing.property_type,
                transaction_type: listing.transaction_type,
              }}
              size="lg"
              showText={true}
            />
          </div>

          <div className="flex space-x-4 mb-4">
            <button
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${activeTab === 'details' ? 'bg-sky-600' : 'bg-slate-700'} hover:bg-sky-500`}
              onClick={() => setActiveTab('details')}
            >
              <FaInfoCircle className="text-xl" />
              <span>Details</span>

            </button>

            {userEmail && userEmail !== "null" && (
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

              <div className="space-y-6">
                {activeTab === 'details' && (
                  <>
                    {/* Category */}
                    <CategorySection category={category} />

                    {/* Location */}
                    <div className="flex items-center text-sm text-slate-300">
                      <FaLocationArrow className="text-lg text-blue-400 mr-2" />
                      <span>{listing.location}</span>
                    </div>

                    {/* Property Details Card */}
                    <div className="bg-white p-4 rounded-lg shadow-md space-y-3 border border-gray-200">
                      <div className="flex items-center space-x-2 text-lg font-semibold text-green-600">
                        <FaDollarSign />
                        <span>Rs. {listing.price}</span>
                      </div>

                      <div className="flex items-center space-x-2 text-gray-700">
                        <FaExchangeAlt className="text-yellow-500" />
                        <span><strong>Transaction:</strong> {listing.transaction_type}</span>
                      </div>

                      {listing.area && (
                        <div className="flex items-center space-x-2 text-gray-700">
                          <FaRulerCombined className="text-blue-500" />
                          <span><strong>Area:</strong> {listing.area} sq mt</span>
                        </div>
                      )}

                      {listing.property_type && (
                        <div className="flex items-center space-x-2 text-gray-700">
                          <FaCity className="text-orange-500" />
                          <span><strong>Type:</strong> {listing.property_type}</span>
                        </div>
                      )}

                      {listing.category && (
                        <div className="flex items-center space-x-2 text-gray-700">
                          <FaArchive className="text-purple-500" />
                          <span><strong>Category:</strong> {listing.category}</span>
                        </div>
                      )}

                      {listing.updated_at && (
                        <div className="flex items-center space-x-2 text-gray-500 text-sm">
                          <FaCalendarAlt />
                          <span>Last updated: {new Date(listing.updated_at).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>

                    {/* Phone Number Section */}
                    {userPhone && (
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-4 rounded-lg shadow-lg mt-6 text-white flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <svg
                            className="w-6 h-6 text-white animate-pulse"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M3 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-.586 1.414l-1.293 1.293a16.02 16.02 0 006.586 6.586l1.293-1.293A2 2 0 0115 15h2a2 2 0 012 2v2a2 2 0 01-2 2h-.5C10.253 21 3 13.747 3 5.5V5z"
                            />
                          </svg>
                          <div>
                            <p className="text-sm">Call the Property Owner</p>
                            <p className="text-xl font-bold">{isLoggedIn ? userPhone : 'Login to view'}</p>
                          </div>
                        </div>
                        {!isLoggedIn && (
                          <a
                            href="/login"
                            className="bg-white text-blue-600 font-semibold px-4 py-2 rounded shadow hover:bg-gray-100"
                          >
                            Login
                          </a>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>



            )}
            {activeTab === 'contact' && userEmail && userEmail !== "null" && (
              <ListingContactForm recipientEmail={userEmail} />
            )}
          </div>

          <NearbyProperties listings={nearbyListings} />


          <LatestProfessionals />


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
                unitCode: 'MTK', // Square meters (or use SQF for square feet)
              },
              datePosted: listing.created_at,
            }),
          }}
        />
      )}

      {/* Report Modal */}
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
