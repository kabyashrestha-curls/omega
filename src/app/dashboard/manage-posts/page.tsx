"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import jwt from 'jsonwebtoken';
import Link from 'next/link';
import { FiEdit, FiEye, FiTrash, FiPlus, FiList } from 'react-icons/fi';
import Image from 'next/image';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface Post {
  id: number;
  title: string;
  content: string;
  images: string[]; // Changed to handle the array of image URLs
  created_at: string;
  slug: string;
}

export default function ManagePosts() {
  const [user, setUser] = useState<{ userId: number; email: string } | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [deletePostId, setDeletePostId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const user = jwt.decode(token) as { userId: number; email: string };
      setUser(user);
      fetchPosts(user.userId, token);
    } else {
      router.push('/login');
    }
  }, [router]);

  const fetchPosts = async (userId: number, token: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/get-posts?userId=${userId}`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        // Sort the posts by date (created_at) in descending order
        const sortedPosts = data.sort((a: Post, b: Post) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        setPosts(sortedPosts);
      } else {
        throw new Error('Failed to fetch posts');
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
      toast.error('Failed to fetch posts');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (deletePostId === null) return;

    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`/api/delete-post/${deletePostId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        toast.success('Post deleted successfully');
        fetchPosts(user!.userId, token!);
      } else {
        throw new Error('Failed to delete post');
      }
    } catch (error) {
      console.error('Error deleting post:', error);
      toast.error('Failed to delete post');
    } finally {
      setDeletePostId(null);
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="container mx-auto px-4 py-8 bg-gray-900 text-white">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Manage Posts</h1>
          <div className="flex space-x-4">
            <Link href="/dashboard/add-post">
              <p className="flex items-center bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
                <FiPlus className="mr-2" /> Add Post
              </p>
            </Link>
            <Link href="/dashboard/manage-categories">
              <p className="flex items-center bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">
                <FiList className="mr-2" /> Manage Categories
              </p>
            </Link>
          </div>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((_, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-4 shadow-md flex flex-col justify-between">
                <div className="h-6 bg-gray-700 animate-pulse mb-2 rounded"></div>
                <div className="h-4 bg-gray-700 animate-pulse mb-2 rounded"></div>
                <div className="w-full h-32 bg-gray-700 animate-pulse mb-2 rounded"></div>
                <div className="h-4 bg-gray-700 animate-pulse rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.length > 0 ? (
              posts.map(post => (
                <div key={post.id} className="bg-gray-800 rounded-lg p-4 shadow-md flex flex-col">
                  <div className="flex flex-col mb-4">
                    <h2 className="text-lg font-bold text-white mb-2">{post.title}</h2>
                    {post.images && post.images[0] && (
  <div className="w-full h-40 overflow-hidden rounded-lg relative mb-4">
    <Image
      src={post.images[0]} // Use the first image from the array
      alt={post.title}
      width={320}
      height={200}
      className="w-full h-full object-cover" // Ensure the image fills the container without overflow
    />
  </div>
)}

                    <p className="text-sm text-gray-400">
                      {new Date(post.created_at).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>

                  {/* Container for the buttons */}
                  <div className="flex items-center justify-between mt-4"> {/* Ensure enough space between content and buttons */}
                    <Link href={`/dashboard/edit-post/${post.id}`}>
                      <p className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded">
                        <FiEdit className="inline-block" />
                      </p>
                    </Link>
                    <Link href={`/blog/posts/${post.slug}`}>
                      <p className="bg-lime-500 hover:bg-lime-600 text-white px-2 py-1 rounded">
                        <FiEye className="inline-block" />
                      </p>
                    </Link>
                    <button
                      className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
                      onClick={() => setDeletePostId(post.id)}
                    >
                      <FiTrash className="inline-block" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p>No posts found.</p>
            )}
          </div>
        )}
      </div>
      {deletePostId !== null && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-4 rounded-lg w-full max-w-md">
            <p className="text-lg font-bold mb-2">Confirm Deletion</p>
            <p className="mb-4">Are you sure you want to delete this post?</p>
            <div className="flex justify-end">
              <button
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded mr-2"
                onClick={handleDelete}
              >
                Delete
              </button>
              <button
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
                onClick={() => setDeletePostId(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
