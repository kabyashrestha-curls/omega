"use client"
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import OpenLayersMap from '@/components/OpenLayerMapsMulti';
import 'react-image-gallery/styles/css/image-gallery.css';
import ImageSection from '@/components/ImageSection';
import DescriptionSection from '@/components/DescriptionSection';
import YouTubeSection from '@/components/YoutubeSection';
import FeaturedLists from '@/components/FeaturedListsSidebar';
import ListingBreadcrumbs from '@/components/ListingBreadcrumbs';
import { FaInfoCircle, FaEnvelope } from 'react-icons/fa';
import ActivationsList from '@/components/ActivationList';
import FlagCounter from '@/components/FlagCounter';
import DonorList from '@/components/DonorList/page';

interface Activation {
  id: number;
  title: string;
  description: string;
  image_urls: string[];
  address: string;
  latitude: number;
  longitude: number;
  slug: string;
  activation_date: string;
  end_date: string;
  operator_callsign: string | null;
  dxcc_entity: string | null;
  contact_count: number;
  logbook_url: string | null;
}

const ActivationDetail: React.FC<{ params: { slug: string } }> = ({ params }) => {
  const [activation, setActivation] = useState<Activation | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState('details');
  const router = useRouter();
  const { slug } = params;

  useEffect(() => {
    const fetchActivationDetail = async () => {
      try {
        const res = await fetch(`/api/get-activation-by-slug/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setActivation(data);
        } else {
          throw new Error('Activation not found');
        }
      } catch (error) {
        console.error('Error fetching activation detail:', error);
        router.push('/activations'); // Redirect if error
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchActivationDetail();
    }
  }, [slug, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="spinner" aria-label="Loading..."></div>
      </div>
    );
  }

  if (!activation) {
    return <p>Error loading activation. Please try again later.</p>;
  }

  const coordinates = { latitude: activation.latitude, longitude: activation.longitude };
  if (!coordinates) {
    return <p>Location information is missing for this activation.</p>;
  }

  const images = activation.image_urls.map((imageUrl) => ({
    original: imageUrl,
    thumbnail: imageUrl,
  }));

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString(); // Format to only show the date
  };



  return (
    <section>
      {/* Breadcrumbs */}
      <ListingBreadcrumbs
        listingTitle={activation.title}
        listingType="activation"
      />

      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* Left Section */}
        <div className="col-span-2 bg-slate-200 shadow-md">
          <div className="max-w-full mx-auto shadow-lg ">
            <ImageSection images={images} title={activation.title} />

          </div>
          <div className="max-w-full mx-auto shadow-lg ">

            <DescriptionSection description={activation.description} />
          </div>
          <OpenLayersMap
            markers={[{
              latitude: coordinates.longitude,
              longitude: coordinates.latitude,
              title: activation.title,
              slug: activation.slug,
            }]}
          />
        </div>

        {/* Right Section */}
        <div className="col-span-1 bg-slate-800 p-6 text-white shadow-lg">
          <div className="flex space-x-4 mb-4">
            <button
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${activeTab === 'details' ? 'bg-sky-600' : 'bg-slate-700'} hover:bg-sky-500`}
              onClick={() => setActiveTab('details')}
            >
              <FaInfoCircle className="text-xl" />
              <span>Activation</span>
            </button>
          </div>

          <div className="space-y-4">
            {activeTab === 'details' && (
              <>
                <div>
                  <p><strong>Title:</strong> {activation.title}</p>
                  <p><strong>Location:</strong> {activation.address}</p>
                  <p><strong>Activation Dates:</strong> {formatDate(activation.activation_date)} - {formatDate(activation.end_date)}</p>
                  <p><strong>Operator Callsign:</strong> {activation.operator_callsign || 'N/A'}</p>
                  <p><strong>DXCC Entity:</strong> {activation.dxcc_entity || 'N/A'}</p>
                  <p><strong>Contact Count:</strong> {activation.contact_count}</p>
                </div>
              </>
            )}
          </div>
          <DonorList />

          <FlagCounter></FlagCounter>


        </div>
      </div>
    </section>
  );
};

export default ActivationDetail;
