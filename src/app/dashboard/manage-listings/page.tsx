"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import jwt from 'jsonwebtoken';
import Link from 'next/link';
import { FiEdit, FiEye, FiTrash, FiPlus } from 'react-icons/fi';
import Image from 'next/image';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface Listing {
  slug: string;
  id: number;
  title: string;
  description: string;
  image_url: string | null;
  created_at: string;
}

export default function ManageListings() {
  const [user, setUser] = useState<{ userId: number; email: string } | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [deleteListingId, setDeleteListingId] = useState<number | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const user = jwt.decode(token) as { userId: number; email: string };
      setUser(user);
      fetchListings(user.userId, token);
    } else {
      router.push('/login');
    }
  }, [router]);

  const fetchListings = async (userId: number, token: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/get-listings?userId=${userId}`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setListings(data);
      } else {
        throw new Error('Failed to fetch listings');
      }
    } catch (error) {
      console.error('Error fetching listings:', error);
      toast.error('Failed to fetch listings');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (deleteListingId === null) return;

    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`/api/delete-listing/${deleteListingId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        toast.success('Listing deleted successfully');
        fetchListings(user!.userId, token!);
      } else {
        throw new Error('Failed to delete Listing');
      }
    } catch (error) {
      console.error('Error deleting Listing:', error);
      toast.error('Failed to delete Listing');
    } finally {
      setDeleteListingId(null);
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="container mx-auto px-4 py-8 bg-gray-900 text-white">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Manage Listings</h1>
          <Link href="/dashboard/add-listing">
            <p className="flex items-center bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
              <FiPlus className="mr-2" /> Add Listing
            </p>
          </Link>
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
            {listings.length > 0 ? (
              listings.map(listing => (
                <div key={listing.id} className="bg-gray-800 rounded-lg p-4 shadow-md flex flex-col justify-between">
                  <div>
                    <Link href={`/listing/${listing.slug}`} passHref>
                      <h2 className="text-lg font-bold text-white mb-2 cursor-pointer">{listing.title}</h2>
                   
                    {listing.image_url && (
                      <div className="w-full h-32 relative mb-2">
                        <Image
                          src={listing.image_url}
                          alt={listing.title}
                          layout="fill"
                          objectFit="cover"
                          className="rounded-lg"
                        />
                      </div>
                    )}
                     </Link>
                    <p className="text-sm text-gray-400">
                      {new Date(listing.created_at).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className="flex items-center justify-end space-x-2 mt-4">
                    <Link href={`/dashboard/edit-listing/${listing.id}`}>
                      <p className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded">
                        <FiEdit className="inline-block" />
                      </p>
                    </Link>
                    <button
                      className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
                      onClick={() => setDeleteListingId(listing.id)}
                    >
                      <FiTrash className="inline-block" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p>No listings found.</p>
            )}
          </div>
        )}
      </div>
      {deleteListingId !== null && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-4 rounded-lg w-full max-w-md">
            <p className="text-lg font-bold mb-2">Confirm Deletion</p>
            <p className="mb-4">Are you sure you want to delete this listing?</p>
            <div className="flex justify-end">
              <button
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded mr-2"
                onClick={handleDelete}
              >
                Delete
              </button>
              <button
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
                onClick={() => setDeleteListingId(null)}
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
