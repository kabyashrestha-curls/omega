'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import axios from 'axios';

interface User {
  id: number;
  name: string;
  profession?: string;
  profile_image_url?: string;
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
          .slice(0, 5); // limit to 5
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
    <div className="bg-white rounded-lg shadow-md p-4 space-y-4">
      <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Latest Professionals</h3>

      {loading ? (
        <p className="text-sm text-gray-500">Loading...</p>
      ) : latestUsers.length === 0 ? (
        <p className="text-sm text-gray-500">No professionals found.</p>
      ) : (
        latestUsers.map(user => (
          <Link key={user.id} href={`/profiles/${user.id}`} className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded transition">
            <img
              src={user.profile_image_url || '/uploads/user_nopic.jpg'}
              alt={user.name}
              className="w-12 h-12 rounded-full object-cover border"
            />
            <div>
              <p className="text-sm font-medium text-gray-800">{user.name}</p>
              {user.profession && (
                <p className="text-xs text-gray-600">{user.profession}</p>
              )}
            </div>
          </Link>
        ))
      )}
    </div>
  );
}
