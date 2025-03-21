"use client";

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import FeaturedLists from '@/components/FeaturedListsSidebar';

interface Listing {
  id: number;
  title: string;
  slug: string;
  image_url: string;
  description: string;
}

const SearchResults = () => {
  const [results, setResults] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const query = searchParams?.get('query') || ''; // Default to an empty string if query is null

  useEffect(() => {
    const fetchResults = async () => {
      if (query) {
        try {
          const res = await fetch(`/api/search-listings?query=${encodeURIComponent(query)}`);
          const data = await res.json();

          const listingsWithImage = await Promise.all(
            data.map(async (listing: { id: number; title: string; slug: string; description: string }) => {
              const res = await fetch(`/api/get-listing-by-slug/${listing.slug}`);
              const listingDetail = await res.json();
              return {
                ...listing,
                image_url: listingDetail.image_urls ? listingDetail.image_urls[0] : '',
              };
            })
          );

          setResults(listingsWithImage);
        } catch (error) {
          console.error('Error fetching search results:', error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    fetchResults();
  }, [query]);

  if (loading) return <p>Loading results...</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">
        {results.length > 0
          ? `Showing ${results.length} results for "${query}"`
          : `No results found for "${query}"`}
      </h2>

      <ul className="space-y-4">
        {results.map((listing) => (
          <li key={listing.id} className="flex items-start space-x-4 border-b pb-4">
            {listing.image_url && (
              <img
                src={listing.image_url}
                alt={listing.title}
                className="w-16 h-16 object-cover rounded"
              />
            )}
            <div>
              <a href={`/lists/${listing.slug}`} className="text-blue-500 font-medium text-lg">
                {listing.title}
              </a>
              <p className="text-gray-600 text-sm">
                {listing.description.replace(/<\/?[^>]+(>|$)/g, "").slice(0, 150)}...
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

const SearchPage = () => {
  return (
    <div className="flex flex-col md:flex-row">
      {/* Main content area */}
      <div className="w-full md:w-2/3 p-4">
        <Suspense fallback={<div>Loading...</div>}>
          <SearchResults />
        </Suspense>
      </div>

      {/* Right sidebar (Featured Listings) */}
      <aside className="w-full md:w-1/3 p-4 bg-slate-700 border-t md:border-l">
        <Suspense fallback={<div>Loading...</div>}>
          <FeaturedLists />
        </Suspense>
      </aside>
    </div>
  );
};

export default SearchPage;
