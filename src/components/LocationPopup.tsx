// LocationPopup.tsx
import React from 'react';
import Link from 'next/link'; // Correct import for Link

interface LocationPopupProps {
  locationDetails: any;
  onClose: () => void;
  onPopupClick: (slug: string) => void;  // <-- Add onPopupClick to the props
}

const LocationPopup: React.FC<LocationPopupProps> = ({ locationDetails, onClose, onPopupClick }) => {
  const getDescriptionPreview = (description: string) => {
    const words = description.split(' ');
    return words.slice(0, 21).join(' ') + (words.length > 21 ? '...' : '');
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-96 h-96 flex flex-col">
        <h2>{locationDetails.title}</h2>
        <div>{locationDetails.category}</div>
        <div>
          <img
            src={locationDetails.image_urls[0]}
            alt={locationDetails.title}
            className="w-full h-48 object-cover"
          />
        </div>
        <p
          dangerouslySetInnerHTML={{
            __html: getDescriptionPreview(locationDetails.description),
          }}
        />
        <Link href={`/lists/${locationDetails.slug}`}>
          <button className="mt-auto bg-blue-500 text-white p-2 rounded-md">View Details</button>
        </Link>
        <button onClick={onClose} className="mt-2 text-red-500">Close</button>
      </div>
    </div>
  );
};

export default LocationPopup;
