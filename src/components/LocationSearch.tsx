import React, { useState, useEffect } from 'react';

interface LocationSearchProps {
  onLocationSelect: (latitude: number, longitude: number) => void;
  onSearchLocationChange: (location: string) => void;
  initialAddress?: string;
  isRequired?: boolean; // Add an optional prop to check if the field is required
  onValidationError?: (error: string | null) => void; // Add a callback to send validation error back to parent
}

const LocationSearch: React.FC<LocationSearchProps> = ({ 
  onLocationSelect, 
  onSearchLocationChange, 
  initialAddress, 
  isRequired, 
  onValidationError 
}) => {
  const [query, setQuery] = useState(initialAddress || ''); // Initialize with initialAddress
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null); // Track validation error

  useEffect(() => {
    setQuery(initialAddress || ''); // Update query when initialAddress changes
  }, [initialAddress]);

  const handleSearchChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchQuery = e.target.value;
    setQuery(searchQuery);
    setError(null); // Reset error on input change

    if (searchQuery.length > 2) {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${searchQuery}`
      );
      const data = await response.json();
      setSuggestions(data);
    } else {
      setSuggestions([]);
    }
  };

  const handleSelect = (latitude: number, longitude: number, displayName: string) => {
    onLocationSelect(latitude, longitude);
    setQuery(displayName); // Keep selected location in input field
    setSuggestions([]); // Clear suggestions after selection
    onSearchLocationChange(displayName); // Update the search location in the parent component
  };

  const validate = () => {
    if (isRequired && !query.trim()) {
      setError('Location address is required.');
      onValidationError && onValidationError('Location address is required.');
      return false;
    }
    onValidationError && onValidationError(null);
    return true;
  };

  return (
    <div>
      <label className="block text-lg font-medium text-gray-700">
        Address <span className="text-red-500">*</span>
      </label>
      <input
        type="text"
        value={query}
        onChange={handleSearchChange}
        placeholder="Search location..."
        className={`w-full border ${error ? 'border-red-500' : 'border-gray-300'} p-2 rounded`}
      />
      {error && <p className="text-red-500 text-sm">{error}</p>} {/* Display error message */}
      <ul className="bg-white border border-gray-300 rounded mt-1">
        {suggestions.map((suggestion, index) => (
          <li
            key={index}
            onClick={() => handleSelect(parseFloat(suggestion.lat), parseFloat(suggestion.lon), suggestion.display_name)}
            className="cursor-pointer hover:bg-gray-200 p-2"
          >
            {suggestion.display_name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LocationSearch;
