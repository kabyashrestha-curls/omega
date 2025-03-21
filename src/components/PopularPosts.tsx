"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

interface Post {
  id: number;
  title: string;
  view_count: number;
  slug: string;
}

const PopularPosts: React.FC = () => {
  const [popularPosts, setPopularPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPopularPosts = async () => {
      try {
        const response = await fetch('/api/get-popular-posts');
        const data = await response.json();
        setPopularPosts(data);
      } catch (error) {
        console.error('Error fetching popular posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPopularPosts();
  }, []);

  const renderSkeleton = () => (
    <div className="space-y-4">
      {[...Array(5)].map((_, index) => (
        <div key={index} className="bg-slate-300 p-3 mb-3 rounded-md animate-pulse">
          <div className="w-3/4 h-6 bg-gray-400 mb-2 rounded-md"></div>
          <div className="w-1/4 h-4 bg-gray-400 rounded-md"></div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-slate-700 p-4 shadow-md rounded-md">
      <h2 className="text-xl font-bold mb-4 text-slate-300">Popular Posts</h2>
      {loading ? (
        renderSkeleton()
      ) : (
        <div className="space-y-4">
          {popularPosts.length > 0 ? (
            popularPosts.map((post) => (
              <Link href={`/blog/posts/${post.slug}`} key={post.id}>
                <div className="bg-slate-300 p-3 mb-3 rounded-md hover:bg-slate-400 transition duration-300">
                  <p className="text-lg font-bold text-slate-800">{post.title}</p>
                  <p className="text-sm text-slate-700">Views: {post.view_count}</p>
                </div>
              </Link>
            ))
          ) : (
            <p className="text-slate-700">No popular posts available</p>
          )}
        </div>
      )}
    </div>
  );
};

export default PopularPosts;
