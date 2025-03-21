"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {  FaHiking, FaBox, FaTree, FaMountain } from 'react-icons/fa';
import Image from 'next/image';

const categories = [
 
  
 
  
  { id: 34, name: 'Hiking', slug: 'hiking', icon: <FaHiking /> },
  { id: 33, name: 'Mountain', slug: 'mountain', icon: <FaMountain /> },
  { id: 35, name: 'Misc', slug: 'misc', icon: <FaBox /> },
  { id: 37, name: 'Attraction', slug: 'attraction', icon: <FaTree /> },
];

interface List {
  id: number;
  title: string;
  category: string;
  image_urls: string[];
  slug: string;
}

const AllListings: React.FC = () => {
  const [lists, setLists] = useState<List[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);

  const fetchLists = async () => {
    setLoading(true);
    try {
      const categoryParam = categoryFilter ? `&category=${categoryFilter}` : '';
      const response = await fetch(`/api/get-all-activations?page=${page}${categoryParam}`);
      const data: List[] = await response.json();
      setLists(data);
    } catch (error) {
      console.error('Error fetching listings:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLists();
  }, [categoryFilter, page]);

  const renderCategoryFilters = () => (
    <div className="mb-4 text-center">
      <h2 className="text-lg font-semibold mb-2">Filter by Category</h2>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          onClick={() => {
            setCategoryFilter(null);
            setPage(1); // Reset to page 1 when filter changes
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
            categoryFilter === null ? 'bg-sky-500 text-white' : 'bg-stone-300 hover:bg-stone-400'
          }`}
        >
          Show All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setCategoryFilter(categoryFilter === cat.slug ? null : cat.slug);
              setPage(1); // Reset to page 1 when filter changes
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
              categoryFilter === cat.slug
                ? 'bg-sky-500 text-white'
                : 'bg-stone-300 hover:bg-gray-400'
            }`}
          >
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>
    </div>
  );

  const renderLists = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {lists.map((list) => (
        <div key={list.id} className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
          <Link href={`/lists/${list.slug}`}>
            {list.image_urls?.[0] && (
              <Image
                src={list.image_urls[0]}
                alt={list.title}
                width={400}
                height={300}
                className="object-cover w-full h-48"
              />
            )}
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2 truncate">{list.title}</h3>
              <div className="flex items-center text-sm text-gray-500">
                {categories.find((cat) => cat.slug === list.category)?.icon}
                <span className="ml-2 capitalize">{list.category}</span>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );

  const renderPagination = () => (
    <div className="flex justify-center mt-6 space-x-2">
      <button
        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
        disabled={page === 1}
        className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-400 transition"
      >
        Previous
      </button>
      <span className="px-4 py-2 font-semibold">Page {page}</span>
      <button
        onClick={() => setPage((prev) => prev + 1)}
        className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
      >
        Next
      </button>
    </div>
  );

  return (
    <div className="px-6 py-6 mx-auto  max-w-screen-lg">
      {renderCategoryFilters()}
      {loading ? <p className="text-center mt-8">Loading...</p> : renderLists()}
      {renderPagination()}
    </div>
  );
};

export default AllListings;
