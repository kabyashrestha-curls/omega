"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaCalendarAlt } from 'react-icons/fa';

interface Post {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  images: string[];  // Array of image URLs
  created_at: string;
  slug: string;
}

const RecentPostsHome: React.FC = () => {
  const [recentPosts, setRecentPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentPosts = async () => {
      try {
        const response = await fetch('/api/get-recent-posts');
        const data = await response.json();
        setRecentPosts(data);
      } catch (error) {
        console.error('Error fetching recent posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentPosts();
  }, []);

  const renderSkeleton = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(3)].map((_, index) => (
        <div className="bg-slate-300 p-4 rounded-md shadow-md mb-6 animate-pulse" key={index}>
          <div className="w-full h-40 bg-gray-400 rounded-lg mb-4"></div>
          <div className="h-6 bg-gray-400 rounded-md mb-2"></div>
          <div className="h-4 bg-gray-400 rounded-md"></div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="p-4 bg-stone-300 pb-5">
      <h2 className="text-2xl font-bold text-slate-700 mb-6 text-center">Recent Posts</h2>
      {loading ? renderSkeleton() : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentPosts.length > 0 ? (
            recentPosts.map((post) => {
              const firstImage = post.images && post.images.length > 0 ? post.images[0] : null; // Get the first image

              return (
                <Link href={`/blog/posts/${post.slug}`} key={post.id}>
                  <p className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition-transform transform hover:scale-105">
                    <div className="relative w-full h-48 rounded-lg overflow-hidden mb-4">
                      {firstImage ? (
                        <Image
                          src={firstImage}
                          alt={post.title}
                          layout="fill"
                          objectFit="cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-300"></div>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">{post.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{post.excerpt}</p>
                    <div className="flex items-center text-gray-500 text-sm">
                      <FaCalendarAlt className="mr-1 text-emerald-700" />
                      {new Date(post.created_at).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </div>
                  </p>
                </Link>
              );
            })
          ) : (
            <p className="text-slate-700 text-center">No recent posts available</p>
          )}
        </div>
      )}
    </div>
  );
};

export default RecentPostsHome;
