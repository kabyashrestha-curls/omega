import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaUtensils, FaShoppingBag, FaBed, FaCar, FaHiking, FaBell, FaBox, FaSun } from 'react-icons/fa';

// Define categories with icons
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

const defaultImage = '/uploads/default-project-image.jpg'; // Update path if necessary

// Function to get the category icon based on the category slug
const getCategoryIcon = (slug: string) => {
  const category = categories.find((cat) => cat.slug === slug);
  return category ? category.icon : null;
};

const Lists: React.FC = () => {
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
    <div className="px-6 py-6 mx-auto bg-gray-200">
      <h1 className="text-2xl font-bold text-center text-slate-700 mb-4">Featured Listings</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {lists.map((list) => (
          <div
            key={list.id}
            className="bg-slate-200 shadow-lg rounded-lg group transform transition-transform duration-300 hover:scale-105 h-full flex flex-col"
          >
            <Link href={`/lists/${list.slug}`} className="block flex-grow">
              <div className="relative w-full h-64">
                <Image
                  src={list.image_urls?.[0] || defaultImage} // Use default image if no URL is available
                  alt={list.title}
                  layout="fill" // This will make the image fill the container
                  objectFit="cover" // Ensure the image covers the area without distorting
                  className="rounded-t-md"
                />
              </div>
              <div className="p-3 flex flex-col flex-grow">
                <p className="text-lg font-semibold text-slate-800 mb-2">{list.title}</p>
                <div className="flex text-sm items-center text-slate-500 mb-4">
                  {getCategoryIcon(list.category)}
                  <span className="ml-2 text-sm">
                    {list.category.charAt(0).toUpperCase() + list.category.slice(1)}
                  </span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );

  return  renderLists();
};

export default Lists;
