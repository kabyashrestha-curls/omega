"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { FaUtensils, FaShoppingBag, FaBed, FaCar, FaHiking, FaBell, FaBox, FaSun } from 'react-icons/fa';
import Image from 'next/image';

const categories = [
  { id: 12, name: 'Restaurants', slug: 'restaurants', icon: <FaUtensils /> },
  { id: 13, name: 'Shopping', slug: 'shopping', icon: <FaShoppingBag /> },
  { id: 16, name: 'Accommodation', slug: 'accommodation', icon: <FaBed /> },
  { id: 24, name: 'Transportation', slug: 'transportation', icon: <FaCar /> },
  { id: 32, name: 'Activities', slug: 'activities', icon: <FaHiking /> },
  { id: 33, name: 'Events', slug: 'events', icon: <FaBell /> },
  { id: 35, name: 'Misc', slug: 'misc', icon: <FaBox /> },
  { id: 37, name: 'Attractions', slug: 'attractions', icon: <FaSun /> },
];

interface List {
  id: number;
  title: string;
  category: string;
  content: string;
  image_urls: string[];
  created_at: string;
  slug: string;
  featured: boolean;
}

const getCategoryIcon = (slug: string) => {
  const category = categories.find((cat) => cat.slug === slug);
  return category ? category.icon : null;
};

const FeaturedLists: React.FC = () => {
  const [lists, setLists] = useState<List[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchLists = async () => {
      try {
        const response = await fetch('/api/get-featured-lists');
        const data: List[] = await response.json();
        const featuredLists = data.filter((list) => list.featured);
        setLists(featuredLists);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLists();
  }, []);

  const renderLists = () => (
    <div className="mt-0 w-full">
      <h2 className="text-xl font-bold mb-4 text-slate-300">Featured Listings</h2>
      <div className="grid grid-cols-1">
        {lists.map((list) => {
          const imageUrl = list.image_urls?.[0] || '';

          return (
            <div
              key={list.id}
              className="bg-slate-200 mb-4 shadow-lg rounded-lg overflow-hidden group transform transition-transform duration-300 hover:scale-105"
            >
              <Link href={`/lists/${list.slug}`} className="block">
                {imageUrl && (
                  <div className="w-full h-40 relative overflow-hidden">
                    {/* Using Next.js Image component */}
                    <Image
                      src={imageUrl}  // Use the image URL directly
                      alt={list.title}
                      width={400}      // Set width
                      height={400}     // Set height
                      className="w-full h-full object-cover rounded-t-md"
                      priority         // Use priority if it's critical for SEO
                    />
                  </div>
                )}
                <div className="p-3">
                  <p className="font-semibold text-slate-800 mb-2">{list.title}</p>
                  <div className="flex text-sm items-center text-slate-500 mb-2">
                    {getCategoryIcon(list.category)}
                    <span className="ml-2">{list.category.charAt(0).toUpperCase() + list.category.slice(1)}</span>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );

  return renderLists();
};

export default FeaturedLists;
