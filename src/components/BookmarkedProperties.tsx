"use client";

import React from 'react';
import Link from 'next/link';
import { useBookmarks } from '@/context/BookmarkContext';
import BookmarkButton from './BookmarkButton';
import { FaTrash, FaEye } from 'react-icons/fa';

const BookmarkedProperties: React.FC = () => {
  const { bookmarkedProperties, clearBookmarks, bookmarkCount } = useBookmarks();

  const stripHtml = (html: string) => {
    const tmp = document.createElement('DIV');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  if (bookmarkCount === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <div className="text-6xl mb-4">💔</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">No Saved Properties</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              You haven't saved any properties yet. Start exploring and save your favorite properties to view them here.
            </p>
            <Link 
              href="/find-properties"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium inline-flex items-center gap-2"
            >
              <FaEye className="h-4 w-4" />
              Explore Properties
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Saved Properties
            </h1>
            <p className="text-gray-600">
              You have {bookmarkCount} saved propert{bookmarkCount === 1 ? 'y' : 'ies'}
            </p>
          </div>
          
          <div className="flex gap-3 mt-4 sm:mt-0">
            <Link 
              href="/find-properties"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium inline-flex items-center gap-2 text-sm"
            >
              <FaEye className="h-4 w-4" />
              Browse More
            </Link>
            
            {bookmarkCount > 0 && (
              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to clear all saved properties?')) {
                    clearBookmarks();
                  }
                }}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium inline-flex items-center gap-2 text-sm"
              >
                <FaTrash className="h-4 w-4" />
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {bookmarkedProperties.map((property) => (
            <div key={property.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              {/* Property Image */}
              <div className="relative">
                <Link href={`/properties/${property.slug}`}>
                  <div className="w-full h-48 relative overflow-hidden">
                    {property.images?.[0] ? (
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                        <span className="text-4xl">🏠</span>
                      </div>
                    )}
                  </div>
                </Link>
                
                {/* Bookmark Button - Positioned absolutely on image */}
                <div className="absolute top-3 right-3">
                  <BookmarkButton property={property} size="sm" />
                </div>
              </div>

              {/* Property Content */}
              <div className="p-4">
                <Link href={`/properties/${property.slug}`} className="block hover:text-blue-600 transition-colors">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {property.title}
                  </h3>
                </Link>

                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {stripHtml(property.description)}
                </p>

                <div className="space-y-2">
                  {/* Price */}
                  <div className="flex items-center text-sm">
                    <span className="text-green-600 font-semibold">
                      Rs. {property.price?.toLocaleString()}
                    </span>
                  </div>

                  {/* Location */}
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="mr-1">📍</span>
                    <span className="truncate">{property.location}</span>
                  </div>

                  {/* Area */}
                  {property.area && (
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="mr-1">📐</span>
                      <span>{property.area} m²</span>
                    </div>
                  )}

                  {/* Property Type */}
                  {property.property_type && (
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="mr-1">🏠</span>
                      <span>{property.property_type}</span>
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <div className="mt-4 pt-4 border-t">
                  <Link 
                    href={`/properties/${property.slug}`}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-center block font-medium text-sm"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookmarkedProperties;
