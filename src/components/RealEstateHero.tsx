'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation'; 
import { FaHome, FaMountain } from 'react-icons/fa';  

const RealEstateHero: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [minArea, setMinArea] = useState<string>('');
  const [maxArea, setMaxArea] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);  // New state for status filter
  const [cities, setCities] = useState<string[]>([]);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  // Fetch categories from API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/get-categories-properties');
        const data = await res.json();
        setCategories(data.map((item: { category: string }) => item.category)); // Extract category names
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  // Fetch cities from API
  useEffect(() => {
    const fetchCities = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/get-city-properties');
        const data = await res.json();
        console.log('Cities:', data); // Check the data here
        setCities(data); // Ensure this is an array of city names
      } catch (error) {
        console.error('Error fetching cities:', error);
      }
    };
    fetchCities();
  }, []);
  

  // Read URL params and set states
  useEffect(() => {
    setSearchTerm(searchParams?.get('search') || '');
    setSelectedTypes(searchParams?.get('propertyType')?.split(',') || []);
    setSelectedCategory(searchParams?.get('category') || null);
    setSelectedCity(searchParams?.get('city') || null);
    setMinPrice(searchParams?.get('minPrice') || '');
    setMaxPrice(searchParams?.get('maxPrice') || '');
    setMinArea(searchParams?.get('minArea') || '');
    setMaxArea(searchParams?.get('maxArea') || '');
    setSelectedStatus(searchParams?.get('transactionType') || null);  // Read status filter from URL params
  }, [searchParams]);

  // Toggle property type selection
  const togglePropertyType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type]
    );
  };

  // Select only one category at a time
  const toggleCategory = (category: string) => {
    setSelectedCategory((prev) => (prev === category ? null : category));
  };

  // Toggle property status selection (For Sale / For Lease)
  const toggleStatus = (status: string) => {
    setSelectedStatus((prev) => (prev === status ? null : status));
  };

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    let url = `/find-properties?search=${searchTerm}`;

    if (selectedTypes.length > 0) url += `&propertyType=${selectedTypes.join(',')}`;
    if (selectedCategory) url += `&category=${selectedCategory}`;
    if (minPrice) url += `&minPrice=${minPrice}`;
    if (maxPrice) url += `&maxPrice=${maxPrice}`;
    if (minArea) url += `&minArea=${minArea}`;
    if (maxArea) url += `&maxArea=${maxArea}`;
    if (selectedCity) url += `&city=${selectedCity}`;
    if (selectedStatus) url += `&transactionType=${selectedStatus}`;  // Include status filter in the URL

    router.push(url);
  };

  return (
    <section className="relative py-8 flex flex-col items-center text-stone-100 bg-stone-800 px-4">
      <div className="text-center mb-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">Find Your Dream Property</h1>
        <p className="text-sm sm:text-base max-w-lg mx-auto">Browse exclusive homes and lands across Nepal.</p>
      </div>

      {/* Property Type Filter */}
      <div className="flex space-x-4 mb-4">
        <button
          onClick={() => togglePropertyType('House')}
          className={`px-4 py-2 flex items-center space-x-2 border rounded-md ${selectedTypes.includes('House') ? 'bg-lime-600 text-white' : 'bg-white text-stone-800'}`}
        >
          <FaHome /> <span>House</span>
        </button>
        <button
          onClick={() => togglePropertyType('Land')}
          className={`px-4 py-2 flex items-center space-x-2 border rounded-md ${selectedTypes.includes('Land') ? 'bg-lime-600 text-white' : 'bg-white text-stone-800'}`}
        >
          <FaMountain /> <span>Land</span>
        </button>
      </div>

      {/* Category Filter (Only One Can Be Selected) */}
      <div className="flex flex-wrap gap-2 mb-4">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => toggleCategory(category)}
            className={`px-4 py-2 border rounded-md ${selectedCategory === category ? 'bg-blue-600 text-white' : 'bg-white text-stone-800'}`}
          >
            {category}
          </button>
        ))}
      </div>
       {/* City Selection Dropdown */}
       <div className="mb-4 w-full max-w-xs">
        <select
          className="w-full p-2 border rounded-md text-gray-700"
          value={selectedCity || ''}
          onChange={(e) => setSelectedCity(e.target.value || null)}
        >
          <option value="">Select City</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Property Status Filter (For Sale / For Lease) */}
      <div className="flex space-x-4 mb-4">
        <button
          onClick={() => toggleStatus('For Sale')}
          className={`px-4 py-2 border rounded-md ${selectedStatus === 'For Sale' ? 'bg-green-600 text-white' : 'bg-white text-stone-800'}`}
        >
          For Sale
        </button>
        <button
          onClick={() => toggleStatus('For Lease')}
          className={`px-4 py-2 border rounded-md ${selectedStatus === 'For Lease' ? 'bg-blue-600 text-white' : 'bg-white text-stone-800'}`}
        >
          For Lease
        </button>
      </div>

      {/* Price Filters */}
      <div className="flex space-x-4 mb-4 text-gray-700">
        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="p-2 border rounded-md w-1/2"
        />
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="p-2 border rounded-md w-1/2"
        />
      </div>

      {/* Area Filters */}
      <div className="flex space-x-4 mb-4 text-gray-700">
        <input
          type="number"
          placeholder="Min Area"
          value={minArea}
          onChange={(e) => setMinArea(e.target.value)}
          className="p-2 border rounded-md w-1/2"
        />
        <input
          type="number"
          placeholder="Max Area"
          value={maxArea}
          onChange={(e) => setMaxArea(e.target.value)}
          className="p-2 border rounded-md w-1/2"
        />
      </div>

      {/* Search Form */}
      <form className="w-full max-w-lg bg-white p-3 rounded-lg shadow-md text-gray-700 flex items-center" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search properties..."
          className="w-full p-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-lime-600"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-lime-600 text-white rounded-r-md hover:bg-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-600"
        >
          🔍
        </button>
      </form>
    </section>
  );
};

export default RealEstateHero;
