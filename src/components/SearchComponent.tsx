// components/SearchComponent.tsx
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import VoiceSearch from './VoiceSearch';

const SearchComponent = () => {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    if (query.trim()) {
      // Redirect to the search results page with query as URL parameter
      router.push(`/search?query=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="search-container">
      <VoiceSearch
        onTranscript={setQuery}
        placeholder="Search listings..."
        className="w-full"
      />
      <button onClick={handleSearch} className="search-button">
        Search
      </button>
    </div>
  );
};

export default SearchComponent;
