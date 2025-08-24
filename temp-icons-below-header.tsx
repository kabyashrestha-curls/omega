"use client";

import React from 'react';
import { FaHome, FaSearch, FaHeart } from 'react-icons/fa';

const IconsBelowHeader = () => {
    return (
        <div className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-center items-center py-4 space-x-8">

                    {/* Icon 1 - Home */}
                    <div className="flex flex-col items-center group cursor-pointer">
                        <div className="bg-blue-100 p-3 rounded-full group-hover:bg-blue-200 transition-colors duration-300">
                            <FaHome className="h-6 w-6 text-blue-600" />
                        </div>
                        <span className="text-sm text-gray-600 mt-2">Properties</span>
                    </div>

                    {/* Icon 2 - Search */}
                    <div className="flex flex-col items-center group cursor-pointer">
                        <div className="bg-green-100 p-3 rounded-full group-hover:bg-green-200 transition-colors duration-300">
                            <FaSearch className="h-6 w-6 text-green-600" />
                        </div>
                        <span className="text-sm text-gray-600 mt-2">Search</span>
                    </div>

                    {/* Icon 3 - Heart */}
                    <div className="flex flex-col items-center group cursor-pointer">
                        <div className="bg-red-100 p-3 rounded-full group-hover:bg-red-200 transition-colors duration-300">
                            <FaHeart className="h-6 w-6 text-red-600" />
                        </div>
                        <span className="text-sm text-gray-600 mt-2">Favorites</span>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default IconsBelowHeader;

// Usage example - add this component below your header/nav component:
/*
  import IconsBelowHeader from './temp-icons-below-header';
  
  // In your layout or page:
  <Header />
  <IconsBelowHeader />
  <main>...</main>
*/
