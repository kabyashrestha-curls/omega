"use client";
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { FaCalendarAlt, FaInfoCircle } from 'react-icons/fa';
import Categories from '@/components/Categories';
import FeaturedLists from '@/components/FeaturedListsSidebar';

interface List {
  id: number;
  title: string;
  slug: string;
  description: string;
  category: string;
  image_urls: string[];
  created_at: string;
}

interface Params {
  category: string;
}

const CategoryDetailPage: React.FC = () => {
  const [lists, setPosts] = useState<List[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const { category } = useParams() as unknown as Params;

  useEffect(() => {
    const fetchPostsByCategory = async () => {
      try {
        const response = await fetch(`/api/get-lists-by-category/${category}`);
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error('Error fetching posts:', error);
      }
    };

    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories/get');
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    if (category) {
      fetchPostsByCategory();
    }

    fetchCategories();
  }, [category]);

  const truncateDescription = (htmlContent: string) => {
    const div = document.createElement("div");
    div.innerHTML = htmlContent;
    const textContent = div.textContent || div.innerText || "";
    const words = textContent.split(" ");
    return words.length > 20 ? words.slice(0, 20).join(" ") + "..." : htmlContent;
  };

  const capitalizeFirstLetter = (text: string) => {
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  return (
    <div className="flex flex-wrap lg:flex-nowrap gap-8 p-6">
      {/* Main content area */}
      <div className="w-full lg:w-2/3">
        <h1 className="text-3xl font-bold mb-6 text-slate-700 flex items-center gap-2">
          📂 Listing Category: {capitalizeFirstLetter(category)}
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {lists.map((list) => (
            <Link key={list.id} href={`/lists/${list.slug}`}>
              <div className="bg-slate-100  shadow-lg rounded-lg cursor-pointer">
                {list.image_urls.length > 0 && (
                  <div className="w-full h-40 relative">
                    <Image
                      src={list.image_urls[0]}
                      alt={list.title}
                      layout="fill"
                      objectFit="cover"
                      className="rounded-lg"
                    />
                  </div>
                )}
                <div className='p-3'>
                <p className="text-lg font-bold mt-3 hover:text-amber-600 text-slate-700">
                  {list.title} 
                </p>
                <div
                  className="text-slate-500  mt-2"
                  dangerouslySetInnerHTML={{ __html: truncateDescription(list.description) }}
                />
                <p className="flex text-sm items-centertext-sm text-gray-400 mt-2">
                
                  {new Date(list.created_at).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Sidebar area */}
      <div className="w-full lg:w-1/3 bg-slate-700 p-4 ">
        
        {/* Sidebar categories list */}
      <Categories></Categories>
      <FeaturedLists></FeaturedLists>
      </div>
    </div>
  );
};

export default CategoryDetailPage;
