"use client";
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

interface Post {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  image_url: string | null;
  created_at: string;
  slug: string | null;
}

interface Params {
  category: string;
}

const CategoryDetailPage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const { category } = useParams() as unknown as Params;

  useEffect(() => {
    if (category) {
      const fetchPostsByCategory = async () => {
        try {
          const response = await fetch(`/api/get-projects-by-category/${category}`);
          const data = await response.json();
          setPosts(data);
        } catch (error) {
          console.error('Error fetching posts:', error);
        } finally {
          setLoadingPosts(false);
        }
      };

      fetchPostsByCategory();
    }

    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/get-project-categories');
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, [category]);

  const renderSkeleton = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[...Array(4)].map((_, index) => (
        <div key={index} className="bg-slate-300 p-4 shadow-md rounded-md animate-pulse">
          <div className="w-full h-32 bg-gray-400 mb-2 rounded-md"></div>
          <div className="w-3/4 h-6 bg-gray-400 mb-2 rounded-md"></div>
          <div className="w-1/2 h-4 bg-gray-400 rounded-md"></div>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <h1 className="text-3xl font-bold mb-6 mt-4 text-slate-700">Project Category: {category}</h1>
      {loadingPosts ? (
        renderSkeleton()
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-slate-300 p-4 shadow-md rounded-md">
              {post.slug ? (
                <Link href={`/blog/posts/${post.slug}`}>
                  <p className="text-lg font-bold hover:text-amber-500 cursor-pointer text-slate-700">{post.title}</p>
                </Link>
              ) : (
                <p className="text-lg font-bold text-slate-300">{post.title}</p>
              )}
              <p className="text-slate-400">{post.excerpt}</p>
              {post.image_url && (
                <div className="w-full h-32 relative mb-2">
                  <Image
                    src={post.image_url}
                    alt={post.title}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-lg"
                  />
                </div>
              )}
              <p className="text-sm text-gray-400">
                {new Date(post.created_at).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default CategoryDetailPage;
