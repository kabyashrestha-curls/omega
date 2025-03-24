"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import jwt from 'jsonwebtoken';

interface User {
  userId: number;
  email: string;
  ktmcoins?: number;
}

const DashboardHome = () => {
  const [user, setUser] = useState<User | null>(null);
  const [postCount, setPostCount] = useState<number | null>(null);
  const [activationCount, setActivationCount] = useState<number | null>(null);
  const [propertiesCount, setPropertiesCount] = useState<number | null>(null); // New state for activations
  const [postsCount, setPostsCount] = useState<number | null>(null); // New state for posts
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const decodedToken = jwt.decode(token) as User;
      setUser(decodedToken);

      // Fetch both post count, activation count, and posts count
      fetchPostCount(decodedToken.userId);
       // New function to fetch activation count
      fetchPostsCount(decodedToken.userId);  // New function to fetch posts count
      fetchPropertiesCount(decodedToken.userId); 
    } else {
      router.replace('/login');
    }
  }, [router]);

  const fetchPostCount = async (userId: number) => {
    try {
      const res = await fetch(`/api/get-qsos-count?userId=${userId}`);
      const data = await res.json();
      setPostCount(data.count);
    } catch (error) {
      console.error('Error fetching post count:', error);
    }
  };

  // New function to fetch activations count
  const fetchPropertiesCount = async (userId: number) => {
    try {
      const res = await fetch(`/api/get-properties-count?userId=${userId}`);
      const data = await res.json();
      setPropertiesCount(data.count);
    } catch (error) {
      console.error('Error fetching activations count:', error);
    }
  };

  // New function to fetch posts count
  const fetchPostsCount = async (userId: number) => {
    try {
      const res = await fetch(`/api/get-post-count?userId=${userId}`);
      const data = await res.json();
      setPostsCount(data.count);
    } catch (error) {
      console.error('Error fetching posts count:', error);
    }
  };

  return (
    <div className="min-h-screen py-12 bg-gray-900 text-center flex flex-col items-center">
      <h1 className="text-4xl font-extrabold text-slate-100 mb-6">
        Welcome
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mx-auto max-w-7xl px-4">
    

        {/* Total Posts */}
        <div className="bg-gray-800 rounded-lg p-6 shadow-lg text-slate-200 w-full transition-transform transform hover:scale-105">
          <h2 className="text-xl font-semibold mb-2">Total Posts</h2>
          <p className="text-4xl font-bold">{postsCount ?? 0}</p>
        </div>
         {/* Total Properties */}
         <div className="bg-gray-800 rounded-lg p-6 shadow-lg text-slate-200 w-full transition-transform transform hover:scale-105">
          <h2 className="text-xl font-semibold mb-2">Total Properties</h2>
          <p className="text-4xl font-bold">{propertiesCount ?? 0}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
