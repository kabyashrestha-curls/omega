'use client'

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation'; // Import here
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import BookmarkButton from '@/components/BookmarkButton';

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

    function stripHtml(html: string): string {
      if (!html) return '';
      return html.replace(/<[^>]+>/g, '');
    }
    


    return (
      <div className="p-4 bg-slate-300">
        <h1 className="text-2xl font-bold mb-4">
          Search Results for: {searchQuery || selectedPropertyTypes.join(', ') || selectedCategory}
        </h1>
    
        {/* Main Layout: Sidebar + Property Grid */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Filters */}
          <div className="w-full lg:w-1/4 border p-4 rounded-lg bg-slate-200 shadow-sm">
            <form onSubmit={handleSearchSubmit} className="mb-4">
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search properties..."
                className="p-2 border rounded w-full text-sm"
              />
            </form>
    
            <div className="mb-4">
              <h2 className="font-semibold mb-2 text-sm">Property Type</h2>
              <div className="flex flex-wrap gap-2">
                {['House', 'Land'].map((type) => (
                  <button
                    key={type}
                    onClick={() => handlePropertyTypeChange(type)}
                    className={`px-3 py-1 text-sm border rounded ${selectedPropertyTypes.includes(type) ? 'bg-lime-600 text-white' : 'bg-white text-gray-800'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
    
            <div className="mb-4">
              <select
                value={selectedCity}
                onChange={handleCityChange}
                className="p-2 border rounded w-full text-sm"
              >
                <option value="">Select a city</option>
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
    
            <div className="mb-4">
              <h2 className="font-semibold mb-2 text-sm">Category</h2>
              <div className="flex flex-wrap gap-2">
                {categories.length ? (
                  categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategoryChange(cat)}
                      className={`px-3 py-1 text-sm border rounded ${selectedCategory === cat ? 'bg-lime-600 text-white' : 'bg-white text-gray-800'}`}
                    >
                      {cat}
                    </button>
                  ))
                ) : <p className="text-sm">No categories</p>}
              </div>
            </div>
    
            <div className="grid grid-cols-2 gap-2 mb-4">
              <input
                type="number"
                value={minPrice}
                onChange={handleMinPriceChange}
                placeholder="Min Price"
                className="p-2 border rounded text-sm"
              />
              <input
                type="number"
                value={maxPrice}
                onChange={handleMaxPriceChange}
                placeholder="Max Price"
                className="p-2 border rounded text-sm"
              />
            </div>
    
            <div className="grid grid-cols-2 gap-2 mb-4">
              <input
                type="number"
                value={minArea}
                onChange={handleMinAreaChange}
                placeholder="Min Area"
                className="p-2 border rounded text-sm"
              />
              <input
                type="number"
                value={maxArea}
                onChange={handleMaxAreaChange}
                placeholder="Max Area"
                className="p-2 border rounded text-sm"
              />
            </div>
    
            <div className="flex gap-2 mb-4">
              {['For Sale', 'For Lease'].map((type) => (
                <button
                  key={type}
                  onClick={() => handleTransactionTypeChange(type)}
                  className={`px-3 py-1 text-sm border rounded ${transactionType === type ? 'bg-lime-600 text-white' : 'bg-white text-gray-800'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
    
          {/* Main Content - Property Cards */}
          <div className="w-full lg:w-3/4">
            {loading ? (
              <p>Loading properties...</p>
            ) : properties.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                {properties.map((property) => (
                  <div key={property.id} className="relative">
                    <Link href={`/properties/${property.slug}`} passHref>
                      <div className="border p-4 rounded-lg bg-white shadow-md hover:shadow-xl transform hover:scale-[1.02] transition-transform duration-300 flex flex-col h-[400px]">
                        {/* Image / Placeholder */}
                        <div className="w-full h-52 mb-3 relative"> {/* Added relative for bookmark positioning */}
                          {property.images?.[0] ? (
                            <img
                              src={property.images[0]}
                              alt={property.title}
                              className="w-full h-full object-cover rounded-md"
                            />
                          ) : (
                            <div className="w-full h-full bg-gray-100 rounded-md flex items-center justify-center text-gray-400 text-sm">
                              No Image
                            </div>
                          )}
                        </div>

                        {/* Title + Description */}
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-lime-700 line-clamp-1 mb-1">
                            {property.title}
                          </h3>
                          <p className="text-sm text-gray-700 line-clamp-2 min-h-[40px]">
                            {stripHtml(property.description)}
                          </p>
                        </div>

                        {/* Bottom section fixed to bottom */}
                        <div className="mt-auto space-y-1 pt-2 border-t">
                          {/* Price */}
                          <div className="text-sm text-gray-600 flex items-center gap-1">
                            <span>💰</span>
                            <span className="font-semibold text-gray-800">
                              Rs. {property.price}
                            </span>
                          </div>

                          {/* Location */}
                          <div className="text-sm text-gray-600 flex items-center gap-1">
                            <span>📍</span>
                            <span className="truncate">
                              {property.location.split(' ').slice(0, 7).join(' ')}...
                            </span>
                          </div>

                          {/* Area */}
                          <div className="text-sm text-gray-600 flex items-center gap-1">
                            <span>📐</span>
                            <span>{property.area} m²</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                    
                    {/* Bookmark Button - Positioned absolutely on top-right */}
                    <div className="absolute top-6 right-6 z-10">
                      <BookmarkButton property={property} size="sm" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>No properties found for your search.</p>
            )}
          </div>
        </div>
      </div>
    );
    
};
export default PropertiesPage;

