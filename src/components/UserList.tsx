'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import LocationSelector from './LocationSelector';

interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  profession?: string;
  bio?: string;
  profile_image_url?: string;
  slug: string;
  province?: string;
  district?: string;
  municipality?: string;
  ward_number?: string | number;
}

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [professionFilter, setProfessionFilter] = useState('');
  const [provinceFilter, setProvinceFilter] = useState('');
  const [districtFilter, setDistrictFilter] = useState('');
  const [municipalityFilter, setMunicipalityFilter] = useState('');
  const [wardFilter, setWardFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const searchParams = useSearchParams()!;
  const router = useRouter();

  const professions = [
    'Agent', 'Amin', 'Engineer', 'Electrician', 'Plumber',
    'Painter', 'Carpenter', 'Mason', 'Welder', 'Loader', 'Surveyor',
    'Driver', 'Others'
  ];

  // Load URL query params
  useEffect(() => {
    setProfessionFilter(searchParams.get('profession') || '');
    setProvinceFilter(searchParams.get('province') || '');
    setDistrictFilter(searchParams.get('district') || '');
    setMunicipalityFilter(searchParams.get('municipality') || '');
    setWardFilter(searchParams.get('ward') || '');
  }, [searchParams]);

  // Fetch users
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

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.profession?.toLowerCase().includes(search.toLowerCase());

    const matchesProfession = professionFilter ? user.profession === professionFilter : true;
    const matchesProvince = provinceFilter ? user.province === provinceFilter : true;
    const matchesDistrict = districtFilter ? user.district === districtFilter : true;
    const matchesMunicipality = municipalityFilter ? user.municipality === municipalityFilter : true;
    const matchesWard = wardFilter ? String(user.ward_number) === wardFilter : true;

    return (
      matchesSearch &&
      matchesProfession &&
      matchesProvince &&
      matchesDistrict &&
      matchesMunicipality &&
      matchesWard
    );
  });

  const updateQueryParam = (key: string, value: string) => {
    const params = new URLSearchParams();
  
    if (search) params.set('search', search);
    if (professionFilter) params.set('profession', professionFilter);
    if (provinceFilter) params.set('province', provinceFilter);
    if (districtFilter) params.set('district', districtFilter);
    if (municipalityFilter) params.set('municipality', municipalityFilter);
    if (wardFilter) params.set('ward', wardFilter);
  
    if (value) params.set(key, value);
    else params.delete(key);
  
    router.push(`/profiles?${params.toString()}`);
  };
  

  return (
    <div className="max-w-full mx-auto p-4 bg-stone-200 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">All Professionals</h2>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 flex-wrap">
        <input
          type="text"
          placeholder="Search by name or profession"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 p-2 border border-gray-300 rounded"
        />

        <select
          value={professionFilter}
          onChange={(e) => {
            setProfessionFilter(e.target.value);
            updateQueryParam('profession', e.target.value);
          }}
          className="w-full md:w-1/4 p-2 border border-gray-300 rounded"
        >
          <option value="">All Professions</option>
          {professions.map((prof) => (
            <option key={prof} value={prof}>
              {prof}
            </option>
          ))}
        </select>

        {/* LocationSelector */}
       
<LocationSelector
  province={provinceFilter}
  setProvince={(val) => {
    setProvinceFilter(val);
    setDistrictFilter('');
    setMunicipalityFilter('');
    setWardFilter('');
    updateQueryParam('province', val);
  }}
  district={districtFilter}
  setDistrict={(val) => {
    setDistrictFilter(val);
    setMunicipalityFilter('');
    setWardFilter('');
    updateQueryParam('district', val);
  }}
  municipality={municipalityFilter}
  setMunicipality={(val) => {
    setMunicipalityFilter(val);
    setWardFilter('');
    updateQueryParam('municipality', val);
  }}
  ward={wardFilter}
  setWard={(val) => {
    setWardFilter(val);
    updateQueryParam('ward', val);
  }}
/>

      </div>

      {loading && <p className="text-gray-500">Loading users...</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <Link key={user.id} href={`/profiles/${user.slug}`}>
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

      {!loading && filteredUsers.length === 0 && (
        <p className="text-gray-500 mt-4">No matching users found.</p>
      )}
    </div>
  );
}
