'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';

interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  profession?: string;
  bio?: string;
  profile_image_url?: string;
  cover_image_url?: string;
}

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [professionFilter, setProfessionFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const searchParams = useSearchParams()!;
  const router = useRouter();

  const professions = [
    'Agent', 'Amin', 'Engineer', 'Electrician', 'Plumber',
    'Painter', 'Carpenter', 'Mason', 'Welder', 'Loader',
    'Driver', 'Others'
  ];

  useEffect(() => {
    const professionFromQuery = searchParams.get('profession');
    if (professionFromQuery) setProfessionFilter(professionFromQuery);
  }, [searchParams]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/get-all-professionals', {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        setUsers(res.data);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Generate slug: profession/name
  const generateSlug = (profession: string, name: string) => {
    const profSlug = profession.toLowerCase().replace(/\s+/g, '-');
    const nameSlug = name.toLowerCase().replace(/\s+/g, '-');
    return `${profSlug}/${nameSlug}`;
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.profession?.toLowerCase().includes(search.toLowerCase());

    const matchesProfession = professionFilter
      ? user.profession === professionFilter
      : true;

    return matchesSearch && matchesProfession;
  });

  const handleProfessionChange = (value: string) => {
    setProfessionFilter(value);
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set('profession', value);
    else params.delete('profession');
    router.push(`/profiles?${params.toString()}`);
  };

  return (
    <div className="max-w-full mx-auto p-4 bg-stone-200 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">All Professionals</h2>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by name or profession"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 p-2 border border-gray-300 rounded"
        />
        <select
          value={professionFilter}
          onChange={(e) => handleProfessionChange(e.target.value)}
          className="w-full md:w-1/3 p-2 border border-gray-300 rounded"
        >
          <option value="">All Professions</option>
          {professions.map((prof) => (
            <option key={prof} value={prof}>
              {prof}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="text-gray-500">Loading users...</p>}

      {/* User Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <Link
            key={user.id}
            href={`/profiles/${generateSlug(user.profession || 'unknown', user.name)}`}
          >
            <div className="bg-white rounded shadow p-4 hover:shadow-lg transition cursor-pointer">
              <img
                src={user.profile_image_url || '/uploads/user_nopic.jpg'}
                alt={user.name}
                className="w-20 h-20 rounded-full object-cover mb-2"
              />
              <h3 className="text-lg font-semibold text-gray-800">{user.name}</h3>
              {user.profession && <p className="text-sm text-gray-600">{user.profession}</p>}
              {user.bio && <p className="text-sm text-gray-700 mt-1 line-clamp-3">{user.bio}</p>}
            </div>
          </Link>
        ))}
      </div>

      {filteredUsers.length === 0 && !loading && (
        <p className="text-gray-500 mt-4">No matching users found.</p>
      )}
    </div>
  );
}
