import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaBed, FaHiking, FaSun, FaBell, FaBox, FaUtensils, FaShoppingBag, FaCar } from 'react-icons/fa';

interface LocationModalProps {
  isOpen: boolean;
  slug: string | null;
  onClose: () => void;
}

const categoryIcons: Record<string, JSX.Element> = {
  accommodation: <FaBed size={16} />,
  activities: <FaHiking size={16} />,
  attractions: <FaSun size={16} />,
  events: <FaBell size={16} />,
  misc: <FaBox size={16} />,
  restaurants: <FaUtensils size={16} />,
  shopping: <FaShoppingBag size={16} />,
  transportation: <FaCar size={16} />,
};

const LocationModal: React.FC<LocationModalProps> = ({ isOpen, slug, onClose }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [details, setDetails] = useState<{
    title: string;
    description: string;
    address: string;
    category: string;
    image_urls: string[];
  } | null>(null);

  useEffect(() => {
    if (isOpen && slug) {
      const fetchDetails = async () => {
        setLoading(true);
        try {
          const response = await fetch(`/api/get-list-by-slug/${slug}`);
          if (!response.ok) throw new Error(`Error: ${response.statusText}`);
          const data = await response.json();
          setDetails(data);
        } catch (err) {
          console.error('Error fetching location details:', err);
        } finally {
          setLoading(false);
        }
      };

      fetchDetails();
    }
  }, [isOpen, slug]);

  if (!isOpen) return null;

  const handleClickOutside = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).classList.contains('modal-backdrop')) {
      onClose();
    }
  };

  const handleNavigate = () => {
    if (slug) {
      router.push(`/lists/${slug}`);
    }
  };

  // Function to limit the description to 21 words
  const truncateDescription = (description: string, wordLimit: number) => {
    const words = description.split(' ');
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(' ') + '...';
    }
    return description;
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50 modal-backdrop"
      onClick={handleClickOutside}
    >
      <div
        className="bg-white p-3 rounded shadow-lg max-w-xs w-full cursor-pointer"
        onClick={handleNavigate}
      >
        {loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : details ? (
          <>
            {/* First Image */}
            {details.image_urls?.[0] && (
              <img
                src={details.image_urls[0]}
                alt={details.title}
                className="w-full h-24 object-cover rounded mb-2"
              />
            )}

            {/* Title */}
            <h2 className="text-sm font-bold mb-1">{details.title}</h2>

            {/* Category with Icon */}
            <div className="flex items-center text-xs text-gray-600 mb-1">
              {categoryIcons[details.category.toLowerCase()] || null}
              <span className="ml-1 capitalize">{details.category}</span>
            </div>

            {/* Truncated Description */}
            <div
              className="text-xs text-gray-500 mb-2"
              dangerouslySetInnerHTML={{
                __html: truncateDescription(details.description, 21),
              }}
            />

            {/* Address */}
            <p className="text-xs text-gray-400 mt-1">{details.address}</p>
          </>
        ) : (
          <p className="text-sm text-gray-500">Details not found.</p>
        )}
      </div>
    </div>
  );
};

export default LocationModal;
