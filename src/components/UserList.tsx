'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { createUserSlug } from '@/utils/slugUtils';

interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  profession?: string;
  bio?: string;
  profile_image_url?: string;
}

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [professionFilter, setProfessionFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<'api' | 'fallback'>('api');

  const searchParams = useSearchParams()!;
  const router = useRouter();

  const professions = [
    'Agent', 'Amin', 'Engineer', 'Electrician', 'Plumber',
    'Painter', 'Carpenter', 'Mason', 'Welder', 'Loader',
    'Driver', 'Software Company', 'Civil Construction Engineer', 'Others'
  ];

  // Fallback data in case API completely fails
  const fallbackUsers: User[] = [
    {
      id: 1,
      name: 'Curl Labs',
      profession: 'Engineer',
      bio: 'Software Company',
      profile_image_url: undefined,
      email: 'curl@example.com',
      phone: undefined
    },
    {
      id: 2,
      name: 'jeshmin123',
      profession: 'Driver',
      bio: 'helloooo',
      profile_image_url: undefined,
      email: 'jeshmin@example.com',
      phone: undefined
    },
    {
      id: 3,
      name: 'Nabin Poudel',
      profession: 'Agent',
      bio: 'Contact me for best housing rentals and buy deals in Nepal',
      profile_image_url: undefined,
      email: 'nabin@example.com',
      phone: undefined
    },
    {
      id: 4,
      name: 'Manisha',
      profession: 'Agent',
      bio: 'Civil construction engineer',
      profile_image_url: undefined,
      email: 'manisha@example.com',
      phone: undefined
    }
  ];

  // Function to fetch users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/get-all-professionals', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        timeout: 5000, // Reduced to 5 second timeout for faster response
      });

      if (res.data && Array.isArray(res.data)) {
        setUsers(res.data);
        setDataSource('api');
        console.log('Loaded users from API:', res.data.length);
      } else {
        setUsers([]);
        setError('Invalid data format received from server');
      }
    } catch (error: any) {
      console.error('Error fetching users:', error);
      console.log('Using fallback data instead');

      // Use fallback data instead of showing error
      setUsers(fallbackUsers);
      setDataSource('fallback');
      setError(null); // Don't show error, just use fallback data

      // Optional: Show a subtle notice that we're using offline data
      // setError('Using offline mode - some data may not be current.');
    } finally {
      setLoading(false);
    }
  };

  // Read URL params (e.g. ?profession=Plumber) on first render
  useEffect(() => {
    const professionFromQuery = searchParams.get('profession');
    if (professionFromQuery) {
      setProfessionFilter(professionFromQuery);
    }
  }, [searchParams]);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const fetchUsersWithRetry = async () => {
      try {
        setLoading(true);
        setError(null);
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/get-all-professionals', {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          timeout: 10000, // 10 second timeout
        });

        if (res.data && Array.isArray(res.data)) {
          setUsers(res.data);
          console.log('Loaded users:', res.data.length);
        } else {
          setUsers([]);
          setError('Invalid data format received from server');
        }
      } catch (error: any) {
        console.error('Error fetching users:', error);
        if (error.code === 'ECONNABORTED') {
          setError('Request timed out. The server may be slow or unavailable.');
        } else {
          setError('Failed to load professionals. Please try refreshing the page.');
        }
        setUsers([]); // Set empty array on error
      } finally {
        setLoading(false);
      }
    };

    fetchUsersWithRetry();
  }, []);

  const filteredUsers = users.filter(user => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.profession?.toLowerCase().includes(search.toLowerCase());

    const matchesProfession = professionFilter
      ? user.profession === professionFilter
      : true;

    return matchesSearch && matchesProfession;
  });

  // Update URL when profession filter changes
  const handleProfessionChange = (value: string) => {
    setProfessionFilter(value);
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set('profession', value);
    } else {
      params.delete('profession');
    }
    router.push(`/profiles?${params.toString()}`);
  };

  return (
    <div className="max-w-full mx-auto p-4 bg-stone-200 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-gray-800">All Professionals</h2>
          {dataSource === 'fallback' && (
            <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full flex items-center gap-1">
              📡 Demo Mode
            </span>
          )}
        </div>
        <button
          onClick={() => fetchUsers()}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
        >
          {loading ? (
            <>
              <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
              Loading...
            </>
          ) : (
            <>
              🔄 Refresh
            </>
          )}
        </button>
      </div>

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

      {/* Loader */}
      {loading && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full"></div>
          <span className="ml-3 text-gray-600">Loading professionals...</span>
        </div>
      )}

      {/* Error Message */}
      {error && !loading && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-center">
            <div className="text-red-400">⚠️</div>
            <div className="ml-3">
              <p className="text-red-800 font-medium">Unable to load professionals</p>
              <p className="text-red-600 text-sm mt-1">{error}</p>
              <button
                onClick={() => fetchUsers()}
                className="mt-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors text-sm"
              >
                Retry Loading
              </button>
            </div>
          </div>
        </div>
      )}

      {/* User Grid */}
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((user) => {
            const userSlug = createUserSlug(user.name, user.id);
            return (
              <Link key={user.id} href={`/profiles/${userSlug}`}>
                <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                  <div className="flex flex-col items-center text-center">
                    <img
                      src={user.profile_image_url || '/uploads/user_nopic.jpg'}
                      alt={user.name}
                      className="w-20 h-20 rounded-full object-cover mb-4 border-2 border-gray-100"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/uploads/user_nopic.jpg';
                      }}
                    />
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">{user.name}</h3>
                    {user.profession && (
                      <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full mb-3">
                        {user.profession}
                      </span>
                    )}
                    {user.bio && (
                      <p className="text-sm text-gray-600 line-clamp-3">{user.bio}</p>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* No Results Message */}
      {filteredUsers.length === 0 && !loading && !error && users.length > 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-medium text-gray-800 mb-2">No matching professionals found</h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your search terms or profession filter
          </p>
          <button
            onClick={() => {
              setSearch('');
              setProfessionFilter('');
              router.push('/profiles');
            }}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Empty State */}
      {users.length === 0 && !loading && !error && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">👥</div>
          <h3 className="text-xl font-medium text-gray-800 mb-2">No professionals found</h3>
          <p className="text-gray-600">
            No professionals are currently registered in the system
          </p>
        </div>
      )}
    </div>
  );
}
