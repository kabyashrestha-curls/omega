"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { FaClock, FaDollarSign, FaMountain } from 'react-icons/fa';

interface Listing {
  id: number;
  title: string;
  description: string;
  image_urls: string[];
  duration: string;
  price: number;
  max_elevation: number;
  slug: string;
}

const Listings: React.FC = () => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  
  // State for sorting options
  const [sortOption, setSortOption] = useState<'price' | 'elevation' | 'duration'>('price');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await fetch('/api/get-all-listings');
        const data: Listing[] = await response.json();
        setListings(data);
      } catch (error) {
        console.error('Error fetching listings:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, []);

  const cleanDescription = (description: string) => {
    const strippedDescription = description.replace(/<[^>]+>/g, '');
    const words = strippedDescription.split(' ');
    return words.length > 20 ? words.slice(0, 20).join(' ') + '...' : strippedDescription;
  };

  // Convert duration to a numeric value for sorting
  const parseDuration = (duration: string) => {
    const match = duration.match(/(\d+)/);
    return match ? parseInt(match[0], 10) : 0;
  };

  // Sort listings based on selected sort option and order
  const sortedListings = [...listings].sort((a, b) => {
    let comparison = 0;

    switch (sortOption) {
      case 'price':
        comparison = a.price - b.price;
        break;
      case 'elevation':
        comparison = a.max_elevation - b.max_elevation;
        break;
      case 'duration':
        comparison = parseDuration(a.duration) - parseDuration(b.duration);
        break;
      default:
        return 0;
    }

    // Reverse comparison for descending order
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  // Calculate paginated listings
  const totalListings = sortedListings.length;
  const totalPages = Math.ceil(totalListings / itemsPerPage);
  const currentListings = sortedListings.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  if (loading) return <div className="flex justify-center items-center h-64">Loading...</div>;

  // Toggle sort order
  const toggleSortOrder = (option: 'price' | 'elevation' | 'duration') => {
    if (sortOption === option) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortOption(option);
      setSortOrder('asc'); // Reset to ascending when changing sort option
    }
  };

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="p-4 ml-4 mr-4">
      {/* Sorting Options */}
      <div className="mb-6 flex space-x-4">
        <button
          onClick={() => toggleSortOrder('price')}
          className={`px-4 py-2 rounded ${sortOption === 'price' ? 'bg-emerald-500 text-white' : 'bg-gray-200'}`}
        >
          Price {sortOption === 'price' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
        </button>
        <button
          onClick={() => toggleSortOrder('elevation')}
          className={`px-4 py-2 rounded ${sortOption === 'elevation' ? 'bg-emerald-500 text-white' : 'bg-gray-200'}`}
        >
          Elevation Gain {sortOption === 'elevation' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
        </button>
        <button
          onClick={() => toggleSortOrder('duration')}
          className={`px-4 py-2 rounded ${sortOption === 'duration' ? 'bg-emerald-500 text-white' : 'bg-gray-200'}`}
        >
          Duration {sortOption === 'duration' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
        </button>
          {/* Total Listings Count */}
      <div className="mt-2 text-gray-700 font-bold">
        Total: {totalListings}
      </div>
      </div>

    

      {/* Listings Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {currentListings.map((listing) => (
          <Link key={listing.id} href={`/listings/${listing.slug}`} className="block group">
            <div className="border rounded-lg shadow-lg overflow-hidden transform transition-transform duration-200 hover:scale-105">
              {listing.image_urls[0] ? (
                <img src={listing.image_urls[0]} alt={listing.title} className="w-full h-32 object-cover" />
              ) : (
                <div className="w-full h-48 bg-gray-300 flex items-center justify-center text-gray-500">
                  No Image Available
                </div>
              )}
              <div className="p-4">
                <h2 className="text-l font-bold mb-2">{listing.title}</h2>
                <div className="mt-4 space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <p className="flex items-center"><FaClock className="mr-2" />{listing.duration} Days</p>
                    <p className="flex items-center"><FaDollarSign className="mr-2" />NPR {Math.floor(listing.price)}</p>
                  </div>
                  <p className="flex items-center"><FaMountain className="mr-2" />Elevation Gain: {listing.max_elevation} m</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-center mt-6">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => handlePageChange(index + 1)}
            className={`px-3 py-1 mx-1 rounded ${currentPage === index + 1 ? 'bg-emerald-500 text-white' : 'bg-gray-200'}`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Listings;
