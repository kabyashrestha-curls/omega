"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import jwt from 'jsonwebtoken';
import Link from 'next/link';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ActivaionItem from '@/components/ActivationItem';
import { FiPlus } from 'react-icons/fi';

interface Listing {
  slug: string;
  id: number;
  title: string;
  description: string;
  image_urls: string[];
  created_at: string;
  featured: boolean;
}

export default function ManageListings() {
  const [user, setUser] = useState<{ userId: number; email: string } | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [filteredListings, setFilteredListings] = useState<Listing[]>([]); // Store filtered listings
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState<string>(''); // Step 1: Add search query state

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decodedUser = jwt.decode(token) as { userId: number; email: string };
        setUser(decodedUser);
        fetchListings(decodedUser.userId, token);
      } catch (error) {
        console.error('Token decoding error:', error);
        toast.error('Session expired. Please log in again.');
        router.push('/login');
      }
    } else {
      toast.warn('Please log in to manage your listings.');
      router.push('/login');
    }
  }, [router]);

  const fetchListings = async (userId: number, token: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/get-dxnations?userId=${userId}&limit=1100`, {  // Fetch a larger number of listings
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setListings(data.listings); // Save all listings
        setFilteredListings(data.listings); // Save all listings as filtered initially
      } else {
        throw new Error('Failed to fetch listings');
      }
    } catch (error) {
      toast.error('Failed to load listings. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteListing = async (listingId: number) => {
    try {
      const res = await fetch(`/api/delete-activation/${listingId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
  
      if (res.ok) {
        toast.success('Listing deleted successfully!');
        setListings((prevListings) => {
          const updatedListings = prevListings.filter((listing) => listing.id !== listingId);
          setFilteredListings(updatedListings); // Update filtered listings
          return updatedListings;
        });
      } else {
        const errorData = await res.json();
        toast.error(`Failed to delete listing: ${errorData.error}`);
      }
    } catch (error) {
      console.error('Error deleting listing:', error);
      toast.error('An error occurred while deleting the listing. Please try again.');
    }
  };

  // Step 2: Filter listings based on search query
  useEffect(() => {
    const filtered = listings.filter(
      (listing) =>
        listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredListings(filtered);
  }, [searchQuery, listings]);

  return (
    <div className="bg-gray-800 p-8 shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl text-white font-bold">Manage DX Activations</h1>

        {/* Add Activation button on the right */}
        <Link href="/dashboard/add-dxnation">
          <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded flex items-center">
            <FiPlus className="inline-block mr-2" /> Add Activation
          </button>
        </Link>
      </div>

      {isLoading ? (
        <p className="text-white">Loading...</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* Display filtered listings */}
            {filteredListings.map((listing) => (
              <div key={listing.id} className="rounded-lg shadow-lg overflow-hidden">
                <ActivaionItem
                  listing={listing}
                  onDelete={handleDeleteListing}
                />
              </div>
            ))}
          </div>
        </>
      )}

      <ToastContainer />
    </div>
  );
}
