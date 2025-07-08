'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';

interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  profession?: string;
  bio?: string;
  ktmcoins?: number;
  profile_image_url?: string;
}

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [professionFilter, setProfessionFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const professions = [
    'Agent', 'Amin', 'Engineer', 'Electrician', 'Plumber',
    'Painter', 'Carpenter', 'Mason', 'Welder', 'Loader',
    'Driver', 'Others'
  ];

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/get-all-user', {
          headers: {
            Authorization: `Bearer ${token}`
          }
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

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) ||
                          user.profession?.toLowerCase().includes(search.toLowerCase());
    const matchesProfession = professionFilter ? user.profession === professionFilter : true;
    return matchesSearch && matchesProfession;
  });

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">All Users</h2>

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
          onChange={(e) => setProfessionFilter(e.target.value)}
          className="w-full md:w-1/3 p-2 border border-gray-300 rounded"
        >
          <option value="">All Professions</option>
          {professions.map(prof => (
            <option key={prof} value={prof}>{prof}</option>
          ))}
        </select>
      </div>

      {/* Loader */}
      {loading && <p className="text-gray-500">Loading users...</p>}

      {/* User Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map(user => (
          <div key={user.id} className="bg-white rounded shadow p-4">
            <img
              src={user.profile_image_url || '/uploads/user_nopic.jpg'}
              alt={user.name}
              className="w-20 h-20 rounded-full object-cover mb-2"
            />
            <h3 className="text-lg font-semibold">{user.name}</h3>
            {user.profession && <p className="text-sm text-gray-600">{user.profession}</p>}
            {user.bio && <p className="text-sm text-gray-700 mt-1 line-clamp-3">{user.bio}</p>}
            {user.ktmcoins !== undefined && (
              <p className="text-sm text-yellow-600 mt-2 font-medium">
                KTM Coins: {user.ktmcoins}
              </p>
            )}
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && !loading && (
        <p className="text-gray-500 mt-4">No matching users found.</p>
      )}
    </div>
  );
}
