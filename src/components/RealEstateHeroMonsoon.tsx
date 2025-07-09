'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  FaTools,
  FaHardHat,
  FaBolt,
  FaPaintRoller,
  FaHammer,
  FaCogs,
  FaTruck,
  FaUserTie,
  FaWrench,
  FaUserCog,
  FaTruckMoving,
  FaRoad,
  FaSearch,
  FaUserShield
} from 'react-icons/fa';

const professionalCategories = [
  { label: 'Engineer', icon: <FaHardHat />, href: '/profiles?profession=Engineer' },
  { label: 'Electrician', icon: <FaBolt />, href: '/profiles?profession=Electrician' },
  { label: 'Plumber', icon: <FaTools />, href: '/profiles?profession=Plumber' },
  { label: 'Painter', icon: <FaPaintRoller />, href: '/profiles?profession=Painter' },
  { label: 'Carpenter', icon: <FaHammer />, href: '/profiles?profession=Carpenter' },
  { label: 'Mason', icon: <FaUserCog />, href: '/profiles?profession=Mason' },
  { label: 'Welder', icon: <FaCogs />, href: '/profiles?profession=Welder' },
  { label: 'Loader', icon: <FaTruckMoving />, href: '/profiles?profession=Loader' },
  { label: 'Driver', icon: <FaRoad />, href: '/profiles?profession=Driver' },
  { label: 'Agent', icon: <FaUserTie />, href: '/profiles?profession=Agent' },
  { label: 'Amin', icon: <FaUserShield />, href: '/profiles?profession=Amin' },
  { label: 'Others', icon: <FaUserCog />, href: '/profiles?profession=Others' },
];

const HeroSection = () => {
  const [search, setSearch] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/find-properties?search=${encodeURIComponent(search)}`);
    }
  };

  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat h-[85vh] flex items-center justify-center text-white"
      style={{ backgroundImage: "url('/uploads/omega-realestate.png')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl px-4 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">
          Discover Properties & Services
        </h1>
        <p className="text-lg sm:text-xl mb-8 text-gray-200">
          Buy or Sell Real Estate Easily. Connect with Trusted Local Professionals.
        </p>

        {/* Property Search Bar */}
        <form onSubmit={handleSearch} className="flex items-center max-w-2xl mx-auto mb-8">
          <input
            type="text"
            placeholder="Search properties..."
            className="flex-grow px-5 py-3 rounded-l-lg text-gray-800 text-sm focus:outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            type="submit"
            className="bg-lime-600 hover:bg-lime-700 px-5 py-3 rounded-r-lg text-white"
          >
            <FaSearch />
          </button>
        </form>

        {/* Professionals Icons */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 justify-center">
          {professionalCategories.map(({ label, icon, href }) => (
            <a
              key={label}
              href={href}
              className="flex flex-col items-center bg-white/20 hover:bg-white/30 transition p-3 rounded-lg text-sm backdrop-blur-md"
            >
              <div className="text-white text-2xl mb-1">{icon}</div>
              <span className="text-white">{label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
