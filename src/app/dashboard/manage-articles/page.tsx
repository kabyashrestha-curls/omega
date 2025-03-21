"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import jwt from 'jsonwebtoken';
import Link from 'next/link';
import { FiEdit, FiEye, FiTrash, FiPlus } from 'react-icons/fi';
import Image from 'next/image';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface Article {
  id: number;
  article_title: string;
  subtitle: string;
  content: string;
  image_url: string | null;
  created_at: string;
  slug: string;
}

export default function ManageArticles() {
  const [user, setUser] = useState<{ userId: number; email: string } | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [deleteArticleId, setDeleteArticleId] = useState<number | null>(null); // State to hold article id for deletion
  const [isLoading, setIsLoading] = useState<boolean>(true); // Loading state
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const user = jwt.decode(token) as { userId: number; email: string };
      setUser(user);
      fetchArticles(user.userId, token);
    } else {
      router.push('/login');
    }
  }, [router]);

  const fetchArticles = async (userId: number, token: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/get-articles`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setArticles(data);
      } else {
        throw new Error('Failed to fetch articles');
      }
    } catch (error) {
      console.error('Error fetching articles:', error);
      toast.error('Failed to fetch articles');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (deleteArticleId === null) return; // Return if no article ID is set

    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`/api/delete-article/${deleteArticleId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        toast.success('Article deleted successfully');
        fetchArticles(user!.userId, token!);
      } else {
        throw new Error('Failed to delete article');
      }
    } catch (error) {
      console.error('Error deleting article:', error);
      toast.error('Failed to delete article');
    } finally {
      setDeleteArticleId(null); // Close modal after deletion attempt
    }
  };

  if (!user) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <ToastContainer />
      <div className="container mx-auto px-4 py-8 bg-gray-900 text-white">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Manage Articles</h1>
          <div className="flex space-x-4">
            <Link href="/dashboard/add-article">
              <p className="flex items-center bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
                <FiPlus className="mr-2" /> Add Article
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
            {articles.length > 0 ? (
              articles.map(article => (
                <div key={article.id} className="bg-gray-800 rounded-lg p-4 shadow-md flex flex-col justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-white mb-2">{article.article_title}</h2>
                    <p className="text-sm text-gray-400 mb-2">{article.subtitle}</p>
                    {article.image_url && (
                      <div className="w-full h-32 relative mb-2">
                        <Image
                          src={article.image_url}
                          alt={article.article_title}
                          layout="fill"
                          objectFit="cover"
                          className="rounded-lg"
                        />
                      </div>
                    )}
                    <p className="text-sm text-gray-400">
                      {new Date(article.created_at).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className="flex items-center justify-end space-x-2 mt-4">
                    <Link href={`/dashboard/edit-article/${article.id}`}>
                      <p className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded">
                        <FiEdit className="inline-block" />
                      </p>
                    </Link>
                    <Link href={`/${article.slug}`}>
                      <p className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded">
                        <FiEye className="inline-block" />
                      </p>
                    </Link>
                    <button
                      className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
                      onClick={() => setDeleteArticleId(article.id)} // Show modal with article id to delete
                    >
                      <FiTrash className="inline-block" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p>No articles found.</p>
            )}
          </div>
        )}
      </div>
      {/* Delete confirmation modal */}
      {deleteArticleId !== null && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-4 rounded-lg w-full max-w-md">
            <p className="text-lg font-bold mb-2">Confirm Deletion</p>
            <p className="mb-4">Are you sure you want to delete this article?</p>
            <div className="flex justify-end">
              <button
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded mr-2"
                onClick={handleDelete}
              >
                Delete
              </button>
              <button
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
                onClick={() => setDeleteArticleId(null)} // Close modal without deleting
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
