'use client'

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation'; // Import here
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';

const PropertiesPage: React.FC = () => {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <PropertiesSearch />
    </Suspense>
  );
};


  const PropertiesSearch = () => {
    const searchParams = useSearchParams();
    const search = searchParams?.get('search') || '';
    const propertyTypesParam = searchParams?.get('propertyType') || '';
    const minPriceParam = searchParams?.get('minPrice') || '';
    const maxPriceParam = searchParams?.get('maxPrice') || '';
    const minAreaParam = searchParams?.get('minArea') || '';
    const maxAreaParam = searchParams?.get('maxArea') || '';
    const categoryParam = searchParams?.get('category') || '';
    const transactionTypeParam = searchParams?.get('transactionType') || '';
    const cityParam = searchParams?.get('city') || ''; // Add city from search params
  
  
    const [properties, setProperties] = useState<any[]>([]);
    const [categories, setCategories] = useState<string[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [searchQuery, setSearchQuery] = useState<string>(search);
    const [selectedPropertyTypes, setSelectedPropertyTypes] = useState<string[]>(propertyTypesParam ? propertyTypesParam.split(',') : []);
    const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || '');
    const [minPrice, setMinPrice] = useState<number | string>(minPriceParam || '');
    const [maxPrice, setMaxPrice] = useState<number | string>(maxPriceParam || '');
    const [minArea, setMinArea] = useState<number | string>(minAreaParam || '');
    const [maxArea, setMaxArea] = useState<number | string>(maxAreaParam || '');
    const [transactionType, setTransactionType] = useState<string>(transactionTypeParam || '');
    const [cities, setCities] = useState<string[]>([]);
    const [selectedCity, setSelectedCity] = useState<string>(cityParam || ''); // Set selectedCity from URL
    
    useEffect(() => {
      const fetchCategories = async () => {
        try {
          const { data } = await axios.get('/api/get-categories-properties');
          setCategories(data.map((item: { category: string }) => item.category) || []);
        } catch (error) {
          console.error('Error fetching categories:', error);
          setCategories([]);
        }
      };
      const fetchCities = async () => {
        try {
          const { data } = await axios.get('/api/get-city-properties');
          setCities(data || []); // Set cities
        } catch (error) {
          console.error('Error fetching cities:', error);
          setCities([]);
        }
      };
  
      const fetchProperties = async () => {
        try {
          const propertyTypeQuery = selectedPropertyTypes.join(',');
          const categoryQuery = selectedCategory;
          const transactionTypeQuery = transactionType || '';
          const cityQuery = selectedCity || ''; 
  
          const url = `/api/get-properties-filtered?search=${encodeURIComponent(searchQuery)}&property_type=${encodeURIComponent(propertyTypeQuery)}&category=${encodeURIComponent(categoryQuery)}&transactionType=${encodeURIComponent(transactionTypeQuery)}&city=${encodeURIComponent(cityQuery)}&minPrice=${encodeURIComponent(minPrice)}&maxPrice=${encodeURIComponent(maxPrice)}&minArea=${encodeURIComponent(minArea)}&maxArea=${encodeURIComponent(maxArea)}`;
  
          const { data } = await axios.get(url);
          setProperties(data.properties);
          setLoading(false);
        } catch (error) {
          console.error('Error fetching properties:', error);
          setLoading(false);
        }
      };
  
      fetchCategories();
    fetchCities();
    fetchProperties();
  }, [selectedPropertyTypes, selectedCategory, minPrice, maxPrice, minArea, maxArea, transactionType, selectedCity]);

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setSearchQuery(event.target.value);
    };
  
    const handleSearchSubmit = (event: React.FormEvent) => {
      event.preventDefault();
    };
  
    const handlePropertyTypeChange = (type: string) => {
      setSelectedPropertyTypes((prevTypes) =>
        prevTypes.includes(type)
          ? prevTypes.filter((t) => t !== type)
          : [...prevTypes, type]
      );
    };
  
    const handleCategoryChange = (category: string) => {
      setSelectedCategory(category);
    };
  
    const handleMinPriceChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setMinPrice(event.target.value);
    };
  
    const handleMaxPriceChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setMaxPrice(event.target.value);
    };
  
    const handleMinAreaChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setMinArea(event.target.value);
    };
  
    const handleMaxAreaChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setMaxArea(event.target.value);
    };
  
    const handleTransactionTypeChange = (type: string) => {
      setTransactionType(type);
    };

    const handleCityChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
      const city = event.target.value;
      setSelectedCity(city);
      const urlParams = new URLSearchParams(window.location.search);
      urlParams.set('city', city);
      window.history.pushState(null, '', '?' + urlParams.toString()); // Update the URL without reloading
    };


  return (
  
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Search Results for: {searchQuery || selectedPropertyTypes.join(', ') || selectedCategory}</h1>

      {/* Search Input Field */}
      <form onSubmit={handleSearchSubmit} className="mb-4">
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search for properties..."
          className="p-2 border rounded-md w-full"
        />
      </form>

      {/* Property Type Filter Buttons */}
      <div className="flex space-x-4 mb-4">
        <button
          onClick={() => handlePropertyTypeChange('House')}
          className={`px-4 py-2 flex items-center space-x-2 border rounded-md ${selectedPropertyTypes.includes('House') ? 'bg-lime-600 text-white' : 'bg-white text-stone-800'}`}
        >
          House
        </button>

        <button
          onClick={() => handlePropertyTypeChange('Land')}
          className={`px-4 py-2 flex items-center space-x-2 border rounded-md ${selectedPropertyTypes.includes('Land') ? 'bg-lime-600 text-white' : 'bg-white text-stone-800'}`}
        >
          Land
        </button>
      </div>
  {/* City Select Filter */}
  <div className="mb-4">
        <select
          value={selectedCity}
          onChange={handleCityChange}
          className="p-2 border rounded-md w-full"
        >
          <option value="">Select a city</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>
      {/* Category Filter Buttons */}
      <div className="flex space-x-4 mb-4">
        {categories && categories.length > 0 ? (
          categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-4 py-2 flex items-center space-x-2 border rounded-md ${selectedCategory === category ? 'bg-lime-600 text-white' : 'bg-white text-stone-800'}`}
            >
              {category}
            </button>
          ))
        ) : (
          <p>No categories available</p>
        )}
      </div>

      {/* Price Filter Inputs */}
      <div className="flex space-x-4 mb-4">
        <input
          type="number"
          value={minPrice}
          onChange={handleMinPriceChange}
          placeholder="Min Price"
          className="p-2 border rounded-md w-full"
        />
        <input
          type="number"
          value={maxPrice}
          onChange={handleMaxPriceChange}
          placeholder="Max Price"
          className="p-2 border rounded-md w-full"
        />
      </div>

      {/* Area Filter Inputs */}
      <div className="flex space-x-4 mb-4">
        <input
          type="number"
          value={minArea}
          onChange={handleMinAreaChange}
          placeholder="Min Area (m²)"
          className="p-2 border rounded-md w-full"
        />
        <input
          type="number"
          value={maxArea}
          onChange={handleMaxAreaChange}
          placeholder="Max Area (m²)"
          className="p-2 border rounded-md w-full"
        />
      </div>

        {/* Transaction Type Filter */}
        <div className="flex space-x-4 mb-4">
        <button
          onClick={() => handleTransactionTypeChange('For Sale')}
          className={`px-4 py-2 border rounded-md ${transactionType === 'For Sale' ? 'bg-lime-600 text-white' : 'bg-white text-stone-800'}`}
        >
          For Sale
        </button>

        <button
          onClick={() => handleTransactionTypeChange('For Lease')}
          className={`px-4 py-2 border rounded-md ${transactionType === 'For Lease' ? 'bg-lime-600 text-white' : 'bg-white text-stone-800'}`}
        >
          For Lease
        </button>
      </div>

      {loading ? (
        <p>Loading properties...</p>
      ) : properties.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {properties.map((property) => (
            <Link key={property.id} href={`/properties/${property.slug}`} passHref>
              <div className="border p-4 rounded-md bg-white hover:shadow-lg transition-all">
                {/* Display images if available */}
                {property.images && property.images.length > 0 && (
                  <div className="mb-4">
                    <img
                      src={property.images[0]} // Show the first image as the thumbnail
                      alt={property.title}
                      className="w-full h-48 object-cover rounded-md"
                    />
                  </div>
                )}

                <h3 className="text-xl font-semibold">{property.title}</h3>
                <p dangerouslySetInnerHTML={{ __html: property.description }} className="mt-2" />
                <p><strong>Price:</strong> ${property.price}</p>
                <p><strong>Location:</strong> {property.location}</p>
                <p><strong>Area:</strong> {property.area} m²</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p>No properties found for your search.</p>
      )}
    </div>
 
  );
};



export default PropertiesPage;

