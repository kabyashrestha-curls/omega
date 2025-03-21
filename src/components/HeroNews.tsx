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

const HeroNews: React.FC = () => {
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
    <div className="bg-slate-700 p-4 rounded-md shadow-md">
      <h2 className="text-lg font-semibold mb-3 text-slate-200">Industry News</h2>
      <div className="space-y-3">
        {recentPosts.length > 0 ? (
          recentPosts.map((post) => (
            <Link href={`/blog/posts/${post.slug}`} key={post.id}>
              <div className="flex items-center bg-slate-200 p-2 mb-2 rounded-md transition-transform transform hover:scale-105 hover:bg-slate-200 hover:shadow-md">
                {post.images.length > 0 && (
                  <div className="w-16 h-16 relative mr-3 overflow-hidden rounded-md">
                    <Image
                      src={post.images[0]} // Use the first image in the array
                      alt={post.title}
                      layout="fill"
                      objectFit="cover"
                    />
                  </div>
                )}
                <div className="flex flex-col">
                  <p className="text-sm font-semibold text-slate-800">{post.title}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(post.created_at).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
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

export default HeroNews;
