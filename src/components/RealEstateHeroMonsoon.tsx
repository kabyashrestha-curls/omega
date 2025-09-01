'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import VoiceSearch from './VoiceSearch';
import {
  FaTools,
  FaHardHat,
  FaBolt,
  FaPaintRoller,
  FaHammer,
  FaCogs,
  FaTruckMoving,
  FaRoad,
  FaUserTie,
  FaUserCog,
  FaUserShield,
  FaFireAlt,
  FaSolarPanel,
  FaLayerGroup,
  FaHome,
  FaBed,
  FaMap,
  FaBuilding,
  FaStore,
  FaIndustry,
  FaCube,
  FaBoxes
} from 'react-icons/fa';

const professionalCategories = [
  { label: 'Engineer', icon: <FaHardHat />, href: '/profiles?profession=Engineer' },
  { label: 'Electrician', icon: <FaBolt />, href: '/profiles?profession=Electrician' },
  { label: 'Plumber', icon: <FaTools />, href: '/profiles?profession=Plumber' },
  { label: 'Painter', icon: <FaPaintRoller />, href: '/profiles?profession=Painter' },
  { label: 'Carpenter', icon: <FaHammer />, href: '/profiles?profession=Carpenter' },
  { label: 'Mason', icon: <FaUserCog />, href: '/profiles?profession=Mason' },
  
  
  { label: 'Agent', icon: <FaUserTie />, href: '/profiles?profession=Agent' },
  { label: 'Amin', icon: <FaUserShield />, href: '/profiles?profession=Amin' },
  { label: 'Chimney Installer', icon: <FaFireAlt />, href: '/profiles?profession=Chimney%20Installer' },
  { label: 'Parquet Installer', icon: <FaLayerGroup />, href: '/profiles?profession=Parquet%20Installer' },
  { label: 'Solar Technician', icon: <FaSolarPanel />, href: '/profiles?profession=Solar%20Technician' },
  { label: 'Others', icon: <FaUserCog />, href: '/profiles?profession=Others' },
];

const propertyCategories = [
  { label: 'House', icon: <FaHome />, href: '/find-properties?type=House' },
  { label: 'Room', icon: <FaBed />, href: '/find-properties?type=Room' },
  { label: 'Land', icon: <FaMap />, href: '/find-properties?type=Land' },
  { label: 'Flat', icon: <FaBuilding />, href: '/find-properties?type=Flat' },
  { label: 'Apartment', icon: <FaBuilding />, href: '/find-properties?type=Apartment' },
  { label: 'Commercial', icon: <FaStore />, href: '/find-properties?type=Commercial' },
];

const productCategories = [
  { label: 'Steel', icon: <FaIndustry />, href: '/products?type=Steel' },
  { label: 'Bricks', icon: <FaCube />, href: '/products?type=Bricks' },
  { label: 'Cement', icon: <FaBoxes />, href: '/products?type=Cement' },
  { label: 'Sand', icon: <FaLayerGroup />, href: '/products?type=Sand' },
  { label: 'Hardwares', icon: <FaLayerGroup />, href: '/products?type=Hardwars' },
  { label: 'Machineries', icon: <FaLayerGroup />, href: '/products?type=Machineries' },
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

  const renderCategoryGrid = (categories: { label: string; icon: JSX.Element; href: string }[]) => (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
      {categories.map(({ label, icon, href }) => (
        <a
          key={label}
          href={href}
          className="flex flex-col items-center bg-white/20 hover:bg-white/30 transition p-3 rounded-lg text-sm backdrop-blur-md"
        >
          <div className="text-white text-2xl mb-1">{icon}</div>
          <span className="text-white text-xs text-center">{label}</span>
        </a>
      ))}
    </div>
  );

  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat h-[95vh] flex flex-col items-center justify-center text-white"
      style={{ backgroundImage: "url('/uploads/omega-realestate.png')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl px-4 text-center w-full">
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">
          Discover Properties, Services & Products
        </h1>
        <p className="text-lg sm:text-xl mb-8 text-gray-200">
          Buy or Sell Real Estate Easily. Connect with Trusted Local Professionals & Explore Construction Products.
        </p>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <VoiceSearch
            onTranscript={setSearch}
            placeholder="Search properties, services or products..."
            className="w-full"
            disableAutoNavigate={true}
          />
        </div>

        {/* Professionals */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Professionals & Services</h2>
          {renderCategoryGrid(professionalCategories)}
        </div>

        {/* Properties & Products in Two Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column - Property Types */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Property Types</h2>
            {renderCategoryGrid(propertyCategories)}
          </div>

          {/* Right Column - Construction Products */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Construction Materials</h2>
            {renderCategoryGrid(productCategories)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
