// components/EditListingForm.tsx
"use client";
import React, { useState } from 'react';


import LocationSearch from '../../LocationSearch';
import OpenLayersMap from '../.././OpenLayerMaps';
import QuillEditor from '@/components/QuillEditor';
import 'ol/ol.css';
interface EditListingFormProps {
  title: string;
  description: string;

  address: string;
  latitude: number | null;
  longitude: number | null;
  setTitle: (title: string) => void;
  setDescription: (desc: string) => void;

  setAddress: (address: string) => void;
  setLatitude: (lat: number | null) => void;
  setLongitude: (lon: number | null) => void;
}

const EditListingForm: React.FC<EditListingFormProps> = ({
  title,
  description,

  address,
  latitude,
  longitude,
  setTitle,
  setDescription,
 
  setAddress,
  setLatitude,
  setLongitude,
}) => {
  const [locationError, setLocationError] = useState<string | null>(null);

  const validateLocation = () => {
    if (!address.trim()) {
      setLocationError('Location address is required.');
      return false;
    }
    setLocationError(null); // Reset error if valid
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate location before submitting
    if (!validateLocation()) {
      return; // Prevent submission if validation fails
    }

    // Proceed with form submission
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('address', address);
    formData.append('latitude', latitude?.toString() || '');
    formData.append('longitude', longitude?.toString() || '');
    // Add other form data here

    // Submit the form (e.g., send form data to API)
  };

  return (
    <form onSubmit={handleSubmit} className="flex-1 space-y-6">
      <div>
        <label htmlFor="title" className="block text-lg font-medium mb-2">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          required
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-lg font-medium mb-2">
          Description <span className="text-red-500">*</span>
        </label>
        <QuillEditor
                onChange={(content) => setDescription(content)}
                initialContent={description}
                required={true}
              />
          </div>

      <div>
     
        <LocationSearch
          onLocationSelect={(lat: number | null, lon: number | null) => {
            setLatitude(lat);
            setLongitude(lon);
          }}
          onSearchLocationChange={setAddress}
          initialAddress={address}
          isRequired={true}
          onValidationError={setLocationError} // Set validation error from LocationSearch
        />
        {locationError && <p className="text-red-500 text-sm">{locationError}</p>} {/* Show error message */}
      </div>

      <OpenLayersMap latitude={latitude} longitude={longitude} setLatitude={setLatitude} setLongitude={setLongitude} />

    </form>
  );
};

export default EditListingForm;
