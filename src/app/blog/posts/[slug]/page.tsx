"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ImageSection from "@/components/ImageSection";
import BlogBreadcrumbs from "@/components/BlogBreadcrumbs";
import 'react-image-gallery/styles/css/image-gallery.css';

interface Post {
  id: number;
  title: string;
  content: string; // HTML content
  images: string[]; // Array of image URLs
  created_at: string;
  category: string;
  user_id: number;
}

const PostDetail: React.FC<{ params: { slug: string } }> = ({ params }) => {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();
  const { slug } = params;

  useEffect(() => {
    const fetchPostDetail = async () => {
      try {
        const res = await fetch(`/api/get-post-by-slug/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setPost(data);
        } else {
          throw new Error("Post not found");
        }
      } catch (error) {
        console.error("Error fetching post detail:", error);
        router.push("/dashboard/manage-posts");
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchPostDetail();
    }
  }, [slug, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="spinner" aria-label="Loading..."></div>
      </div>
    );
  }

  if (!post) {
    return <p>Error loading post. Please try again later.</p>;
  }

  const images = post.images.map((imageUrl) => ({
    original: imageUrl,
    thumbnail: imageUrl,
  }));

  return (
    <section className="w-full">
      {/* Breadcrumbs */}
      <BlogBreadcrumbs
        postTitle={post.title}
        category={post.category}
      />

      {/* Image Gallery - Full width */}
      <div className="w-full mb-0">
        <ImageSection images={images} title={post.title} />
      </div>

      {/* Post Details */}
      <div className="bg-white shadow-lg p-6">
        <p className="text-gray-400 text-sm">
          Published on:{" "}
          {new Date(post.created_at).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>
        <p className="text-gray-400 text-sm">Category: {post.category}</p>

        {/* Render HTML content safely */}
        <div
          className="text-slate-700 mt-4"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </section>
  );
};

export default PostDetail;
