import React from 'react';
import LocationSearch from '@/components/LocationSearch';
import OpenLayersMap from '@/components/OpenLayerMaps';

interface LocationSectionProps {
  latitude: number | null;
  longitude: number | null;
  setLatitude: React.Dispatch<React.SetStateAction<number | null>>;
  setLongitude: React.Dispatch<React.SetStateAction<number | null>>;
  handleLocationSelect: (lat: number, lon: number) => void;
  handleSearchLocationChange: (location: string) => void;
}

const LocationSection: React.FC<LocationSectionProps> = ({
  latitude,
  longitude,
  setLatitude,
  setLongitude,
  handleLocationSelect,
  handleSearchLocationChange,
}) => {
  return (
    <div>
      <LocationSearch onLocationSelect={handleLocationSelect} onSearchLocationChange={handleSearchLocationChange} />
      <OpenLayersMap latitude={latitude} longitude={longitude} setLatitude={setLatitude} setLongitude={setLongitude} />
    </div>
  );
};

export default LocationSection;
