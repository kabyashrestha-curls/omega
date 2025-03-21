"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

// Define the Post interface
interface Post {
  id: number;
  title: string;
  excerpt: string; // Change to match your API response (subtitle)
  content: string;
  images: string[]; // Update to match API response
  created_at: string;
  slug: string;
}

const Posts: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch("/api/get-all-posts");
        const data: Post[] = await response.json();
        setPosts(data);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false); // Ensure loading state is updated
      }
    };

    fetchPosts();
  }, []);

  // Render loading skeletons
  const renderSkeletons = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[...Array(6)].map((_, index) => (
        <div
          key={index}
          className="bg-slate-200 p-4 shadow-md rounded-md animate-pulse"
        >
          <div className="w-full h-32 bg-slate-300 rounded-lg mb-2"></div>
          <div className="h-6 bg-slate-300 rounded-md mb-2"></div>
          <div className="h-4 bg-slate-300 rounded-md mb-2"></div>
          <div className="h-4 bg-slate-300 rounded-md"></div>
        </div>
      ))}
    </div>
  );

  // Render actual posts
  const renderPosts = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {posts.map((post) => (
        <div
          key={post.id}
          className="bg-slate-200 p-4 shadow-md rounded-md group transform transition-transform duration-300 hover:scale-105"
        >
          <Link href={`blog/posts/${post.slug}`}>
            <p className="text-lg font-bold cursor-pointer text-slate-700">
              {post.title}
            </p>
            <p className="text-slate-400">{post.excerpt}</p>
            {post.images.length > 0 && (
              <div className="w-full h-32 relative mb-2 overflow-hidden">
                <Image
                  src={post.images[0]} // Use the first image in the array
                  alt={post.title}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-lg"
                />
              </div>
            )}
            <p className="text-sm text-gray-400">
              {new Date(post.created_at).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </Link>
        </div>
      ))}
    </div>
  );

  return <div>{loading ? renderSkeletons() : renderPosts()}</div>;
};

export default Posts;
