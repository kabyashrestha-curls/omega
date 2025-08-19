"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { FiSearch, FiPlus } from 'react-icons/fi';
import { Audiowide } from "next/font/google";
import { Roboto } from "next/font/google";

const audiowide = Roboto({ weight: "500", subsets: ["latin"] });



interface MenuItem {
  id: number;
  title: string;
  url: string;
  position: number;
  parent_id: number | null;
  inactive: boolean;
  children?: MenuItem[];
}

// Define static menu items
const staticMenuItems: MenuItem[] = [
  { id: 1, title: 'Home', url: '/', position: 1, parent_id: null, inactive: false },
  { id: 2, title: 'Properties', url: '/find-properties', position: 2, parent_id: null, inactive: false },
  { id: 3, title: 'Professionals', url: '/profiles', position: 3, parent_id: null, inactive: false },
  { id: 4, title: 'Contact', url: '/contact', position: 4, parent_id: null, inactive: false },
  { id: 5, title: 'Add Property', url: '/add-property', position: 5, parent_id: null, inactive: false },
];

const Nav = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState<Set<number>>(new Set());
  const { isLoggedIn, logout } = useAuth();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchVisible, setIsSearchVisible] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?query=${encodeURIComponent(searchQuery)}`);
    }
  };

  const toggleDropdown = (id: number) => {
    setOpenDropdowns((prev) => {
      const newDropdowns = new Set(prev);
      newDropdowns.has(id) ? newDropdowns.delete(id) : newDropdowns.add(id);
      return newDropdowns;
    });
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleSearchVisibility = () => setIsSearchVisible((prev) => !prev);

  const handleNavigation = (url: string) => {
    setIsMobileMenuOpen(false);
    setOpenDropdowns(new Set());
    router.push(url);
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const renderMenuItems = (items: MenuItem[], isMobile: boolean = false) => (
    <ul className={`${isMobile ? 'space-y-1' : 'flex space-x-8'} list-none`}>
      {items.map((item) => (
        <li key={item.id} className="relative">
          <div
            className={`${audiowide.className} block px-3 py-2 rounded-md cursor-pointer ${isMobile ? 'text-white hover:bg-gray-700' : 'text-blue-800 hover:text-red-600'
              }`}
            onClick={() => (item.children ? toggleDropdown(item.id) : handleNavigation(item.url))}
          >
            {item.title}
          </div>
          {item.children && (
            <div
              className={`bg-gray-800 p-2 rounded-md shadow-lg ${openDropdowns.has(item.id) ? 'block' : 'hidden'
                } ${isMobile ? 'w-full' : 'absolute w-64'}`}
              style={isMobile ? {} : { top: '100%', left: '0' }}
            >
              <ul className="list-none space-y-2">
                {item.children.map((subItem) => (
                  <li key={subItem.id}>
                    <Link
                      href={subItem.url}
                      className={`${audiowide.className} block px-3 py-2 rounded-md text-blue-800 hover:text-red-600`}
                    >
                      {subItem.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>
      ))}
    </ul>
  );


  return (
    <nav className="bg-slate-100 p-2 relative z-50 pr-8">
      <div className="max-w-full mx-auto flex justify-between items-center relative">
        {/* Logo on the left */}
        <div className="flex items-center flex-col">
          {/* Logo Image */}
          <Link href="/" className="cursor-pointer">
            <img
              src="/uploads/logo.png"
              alt="Logo"
              className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 object-contain hover:opacity-80 transition-opacity" // Adjust size as needed
            />
          </Link>
        </div>




        {/* Right-side elements: Search, nav items, login/logout */}
        <div className="flex items-center space-x-4">


          {/* Desktop Navigation */}
          <div className="hidden sm:flex items-center space-x-8 ml-4">
            {renderMenuItems(staticMenuItems)}

            {!isLoggedIn ? (
              <Link href="/login">
                <p className={`${audiowide.className} text-blue-800 hover:text-red-600 cursor-pointer`}>Login</p>
              </Link>
            ) : (
              <>
                <Link href="/dashboard">
                  <p className={`${audiowide.className} text-blue-800 hover:text-red-600 cursor-pointer`}>Dashboard</p>
                </Link>
                <button
                  className={`${audiowide.className} text-blue-800 hover:text-red-600 focus:outline-none`}
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Search Icon */}
          {isSearchVisible && (
            <form onSubmit={handleSearchSubmit} className="flex items-center ml-2">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-40 sm:w-56 lg:w-64 px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-red-600 text-slate-700"
              />
            </form>
          )}
          <button
            className="text-blue-800 hover:text-red-600 focus:outline-none"
            onClick={toggleSearchVisibility}
          >
            <FiSearch size={20} />
          </button>


          {/* Hamburger Menu for Mobile */}
          <div className="sm:hidden flex items-center">
            <button
              className="text-blue-800 hover:text-red-600 focus:outline-none mr-0"
              onClick={toggleMobileMenu}
            >
              <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`sm:hidden bg-gray-800 ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
        {renderMenuItems(staticMenuItems, true)}

        {!isLoggedIn ? (
          <Link href="/login">
            <p className={`${audiowide.className} text-slate-100 block hover:bg-red-600 px-3 py-2  w-full text-left`}>Login</p>

          </Link>
        ) : (
          <>
            <Link href="/dashboard">
              <p className={`${audiowide.className} text-slate-100 block hover:bg-red-600 px-3 py-2  w-full text-left`}>Dashboard</p>
            </Link>
            <button
              className={`${audiowide.className} text-slate-100 block hover:bg-red-600 px-3 py-2 w-full text-left`}
              onClick={handleLogout}
            >
              Logout
            </button>

          </>
        )}
      </div>
    </nav>
  );
};

export default Nav;
