'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import axios from 'axios';

interface User {
  id: number;
  name: string;
  profession?: string;
  profile_image_url?: string;
  slug?: string | null;
}

export default function LatestProfessionals() {
  const [latestUsers, setLatestUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfessionals = async () => {
      try {
        const res = await axios.get('/api/get-all-professionals');
        const sorted = res.data
          .filter((user: User) => user.profession) // only those with profession
          .sort((a: User, b: User) => b.id - a.id) // newest first
          .slice(0, 6); // limit to 6 for grid
        setLatestUsers(sorted);
      } catch (err) {
        console.error('Error loading professionals:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfessionals();
  }, []);

  return (
    <div className="p-6 mt-6">
      <h2 className="text-xl font-bold text-slate-800 mb-8 text-center">
        Latest Professionals
      </h2>
      {loading ? (
        <p className="text-sm text-gray-500">Loading...</p>
      ) : latestUsers.length === 0 ? (
        <p className="text-sm text-gray-500">No professionals found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {latestUsers.map((user) => {
            // Prefer slug if available, else fallback to id
            const profileUrl = user.slug
              ? `/profiles/${user.slug}`
              : `/profiles/${user.id}`;

            return (
              <Link
                key={user.id}
                href={profileUrl}
                className="group relative rounded-2xl p-6 flex flex-col items-center 
                           backdrop-blur-lg bg-white/30 border border-white/40 shadow-xl 
                           hover:scale-105 transition-transform duration-300"
              >
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md mb-4">
                  <img
                    src={user.profile_image_url || '/uploads/user_nopic.jpg'}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-lg font-semibold text-gray-900 group-hover:text-indigo-600 transition">
                  {user.name}
                </p>
                {user.profession && (
                  <p className="text-sm text-gray-700">{user.profession}</p>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
