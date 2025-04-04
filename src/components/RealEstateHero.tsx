'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation'; 
import { FaCheckCircle, FaHome, FaListAlt, FaMountain, FaUpload } from 'react-icons/fa';  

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
        const res = await fetch('/api/get-categories-properties');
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
        const res = await fetch('/api/get-city-properties');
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
    <section className="relative flex flex-col items-center text-stone-100  bg-gradient-to-b from-stone-700 to-stone-800">
    

      <div className="flex flex-col md:flex-row w-full gap-6 md:gap-4">

        {/* Left Column: Text + Steps to List Property */}
        <div className="w-full md:w-1/2 p-6  mb-6 mt-16">
  <h2 className="text-2xl font-semibold text-slate-300 mb-8 text-center">List Your Property in 3 Simple Steps</h2>
  <div className="flex justify-between items-center space-x-4">
    {/* Step 1 */}
    <div className="flex flex-col items-center gap-2 text-sm text-white hover:text-sky-400 transition duration-300">
      <div className="p-4 bg-sky-400 rounded-full">
        <FaListAlt className="text-white text-2xl" />
      </div>
      <span className="text-center">1. Register Free</span>
    </div>

    {/* Step 2 */}
    <div className="flex flex-col items-center gap-2 text-sm text-white hover:text-sky-400 transition duration-300">
      <div className="p-4 bg-sky-400 rounded-full">
        <FaCheckCircle className="text-white text-2xl" />
      </div>
      <span className="text-center">2. Upload Details </span>
    </div>

    {/* Step 3 */}
    <div className="flex flex-col items-center gap-2 text-sm text-white hover:text-sky-400 transition duration-300">
      <div className="p-4 bg-sky-400 rounded-full">
        <FaHome className="text-white text-2xl" />
      </div>
      <span className="text-center">3: Sell Properties</span>
    </div>
  </div>
</div>


       {/* Right Column: Property Filters */}
<div className="w-full md:w-1/2 py-6 px-6 bg-stone-200 ">
  <div className="mb-6 text-center">
    <h2 className="text-xl text-slate-600 sm:text-2xl font-semibold mb-4">Find Your Dream Property</h2>
  </div>

  {/* Property Type Filter */}
  <div className="flex justify-center space-x-6 mb-6 text-xs">
    <button
      onClick={() => togglePropertyType('House')}
      className={`px-6 py-3 flex items-center space-x-2 border rounded-lg text-sm ${selectedTypes.includes('House') ? 'bg-lime-600 text-white' : 'bg-white text-stone-800'}`}
    >
      <FaHome className="text-lg" /> <span>House</span>
    </button>
    <button
      onClick={() => togglePropertyType('Land')}
      className={`px-6 py-3 flex items-center space-x-2 border rounded-lg text-sm ${selectedTypes.includes('Land') ? 'bg-lime-600 text-white' : 'bg-white text-stone-800'}`}
    >
      <FaMountain className="text-lg" /> <span>Land</span>
    </button>
  </div>

  {/* Category Filter */}
  <div className="flex flex-wrap gap-4 justify-center mb-6 text-xs">
    {categories.map((category) => (
      <button
        key={category}
        onClick={() => toggleCategory(category)}
        className={`px-6 py-3 border rounded-lg text-sm ${selectedCategory === category ? 'bg-blue-600 text-white' : 'bg-white text-stone-800'}`}
      >
        {category}
      </button>
    ))}
  </div>

  {/* City Dropdown */}
  <div className="mb-6 w-2/3 mx-auto">
    <select
      className="w-full p-3 border rounded-lg text-gray-700 text-sm"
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

  {/* Property Status Filter */}
  <div className="flex justify-center space-x-6 mb-6 text-xs">
    <button
      onClick={() => toggleStatus('For Sale')}
      className={`px-6 py-3 border rounded-lg text-sm ${selectedStatus === 'For Sale' ? 'bg-green-600 text-white' : 'bg-white text-stone-800'}`}
    >
      For Sale
    </button>
    <button
      onClick={() => toggleStatus('For Lease')}
      className={`px-6 py-3 border rounded-lg text-sm ${selectedStatus === 'For Lease' ? 'bg-blue-600 text-white' : 'bg-white text-stone-800'}`}
    >
      For Lease
    </button>
  </div>

  {/* Price Filters */}
  <div className="flex justify-center  mb-6 text-xs">
    <input
      type="number"
      placeholder="Min Price"
      value={minPrice}
      onChange={(e) => setMinPrice(e.target.value)}
      className="p-3 border rounded-lg w-1/3 text-sm"
    />
    <input
      type="number"
      placeholder="Max Price"
      value={maxPrice}
      onChange={(e) => setMaxPrice(e.target.value)}
      className="p-3 border rounded-lg w-1/3 text-sm"
    />
  </div>

  {/* Area Filters */}
  <div className="flex justify-center mb-6 text-xs">
    <input
      type="number"
      placeholder="Min Area"
      value={minArea}
      onChange={(e) => setMinArea(e.target.value)}
      className="p-3 border rounded-lg w-1/3 text-sm"
    />
    <input
      type="number"
      placeholder="Max Area"
      value={maxArea}
      onChange={(e) => setMaxArea(e.target.value)}
      className="p-3 border rounded-lg w-1/3 text-sm"
    />
  </div>

  {/* Search Form */}
  <form className="w-full flex items-center mb-6" onSubmit={handleSearch}>
    <input
      type="text"
      placeholder="Search properties..."
      className="w-full p-3 border rounded-l-lg text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-lime-600"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
    <button
      type="submit"
      className="px-6 py-3 bg-lime-600 text-white rounded-r-lg hover:bg-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-600"
    >
      🔍
    </button>
  </form>
</div>

      </div>
    </section>
  );
};

export default RealEstateHero;
