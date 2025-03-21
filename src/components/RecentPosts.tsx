"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface Post {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  images: string[]; // Updated to match the API response
  created_at: string;
  slug: string;
}

const RecentPosts: React.FC = () => {
  const [recentPosts, setRecentPosts] = useState<Post[]>([]);

  useEffect(() => {
    const fetchRecentPosts = async () => {
      try {
        const response = await fetch("/api/get-recent-posts");
        const data = await response.json();
        setRecentPosts(data);
      } catch (error) {
        console.error("Error fetching recent posts:", error);
      }
    };

    fetchRecentPosts();
  }, []);

  return (
    <div className="bg-slate-700 p-4 shadow-md rounded-md">
      <h2 className="text-xl font-bold mb-4 text-slate-300">Recent Posts</h2>
      <div className="space-y-4">
        {recentPosts.length > 0 ? (
          recentPosts.map((post) => (
            <Link href={`/blog/posts/${post.slug}`} key={post.id}>
              <div className="bg-slate-300 p-3 rounded-md mb-2 transition-transform transform hover:scale-105 hover:bg-slate-200 hover:shadow-lg">
                <p className="text-l font-bold cursor-pointer text-slate-800">
                  {post.title}
                </p>
                {post.images.length > 0 && ( // Check if there are images
                  <div className="w-full h-24 relative mb-2 overflow-hidden rounded-lg">
                    <Image
                      src={post.images[0]} // Use the first image in the array
                      alt={post.title}
                      layout="fill"
                      objectFit="cover"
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
              </div>
            </Link>
          ))
        ) : (
          <p className="text-slate-700">No recent posts available</p>
        )}
      </div>
    </div>
  );
};

export default RecentPosts;
