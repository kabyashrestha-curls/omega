"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';

interface Category {
  name: string; // Adjusted to match the API's response
  count: number;
  slug: string;  // Ensure slug is returned from API
}

const Categories: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/get-categories');
        const data = await response.json();

        // Mapping the API response to match the structure
        const mappedCategories = data.map((category: { category: string, count: number }) => ({
          name: category.category, // Rename category to name
          count: category.count,
          slug: category.category.toLowerCase().replace(/\s+/g, '-') // Generating slug
        }));

        setCategories(mappedCategories);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  const capitalizeFirstLetter = (text: string) => {
    if (!text) return ''; // Return empty string if text is undefined or empty
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-slate-300 ml-3 mt-3">Categories</h2>
      <div className="bg-slate-300 shadow-md rounded-md m-3">
        {categories.map((category) => (
          <Link href={`/blog/categories/${category.slug}`} key={category.name}>
            <div className="flex items-center justify-between pl-5 pb-1 pr-5 pt-1">
              <p className="text-slate-700 hover:text-slate-500 cursor-pointer">
                {capitalizeFirstLetter(category.name)}
              </p>
              <div className="bg-slate-700 text-white rounded-full w-6 h-6 flex items-center justify-center">
                {category.count}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;
