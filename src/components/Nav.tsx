"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useBookmarks } from '@/context/BookmarkContext';
import { FiSearch, FiPlus, FiHeart } from 'react-icons/fi';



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
const getMenuItems = (isLoggedIn: boolean): MenuItem[] => [
  { id: 1, title: 'Home', url: '/', position: 1, parent_id: null, inactive: false },
  { id: 2, title: 'Properties', url: '/find-properties', position: 2, parent_id: null, inactive: false },
  { id: 3, title: 'Professionals', url: '/profiles', position: 3, parent_id: null, inactive: false },
  { id: 4, title: 'Contact', url: '/contact', position: 4, parent_id: null, inactive: false },
  { id: 5, title: 'Add Property', url: '/add-property', position: 5, parent_id: null, inactive: false },
  ...(isLoggedIn ? [{ id: 6, title: 'Bookmarks', url: '/bookmarks', position: 6, parent_id: null, inactive: false }] : []),
];

const Nav = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState<Set<number>>(new Set());
  const { isLoggedIn, logout } = useAuth();
  const { bookmarkCount } = useBookmarks();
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

  const renderMenuItems = (isMobile: boolean = false) => {
    const items = getMenuItems(isLoggedIn);
    return (
      <ul className={`${isMobile ? 'space-y-1' : 'flex space-x-6'} list-none`}>
        {items.map((item) => (
          <li key={item.id} className="relative">
            <div
              className={`block px-3 py-2 cursor-pointer ${isMobile ? 'text-gray-700 hover:text-blue-600' : 'text-gray-700 hover:text-blue-600'} ${item.title === 'Bookmarks' ? 'flex items-center gap-2' : ''}`}
              onClick={() => (item.children ? toggleDropdown(item.id) : handleNavigation(item.url))}
            >
              <span>{item.title}</span>
              {item.title === 'Bookmarks' && bookmarkCount > 0 && (
                <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {bookmarkCount > 99 ? '99+' : bookmarkCount}
                </span>
              )}
            </div>
            {item.children && (
              <div
                className={`bg-white border shadow-lg p-2 ${openDropdowns.has(item.id) ? 'block' : 'hidden'} ${isMobile ? 'w-full' : 'absolute w-48'}`}
                style={isMobile ? {} : { top: '100%', left: '0' }}
              >
                <ul className="list-none space-y-1">
                  {item.children.map((subItem) => (
                    <li key={subItem.id}>
                      <Link
                        href={subItem.url}
                        className="block px-3 py-2 text-gray-700 hover:text-blue-600"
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
  };


  return (
    <nav className="bg-white border-b border-gray-200 p-4">
      <div className="max-w-full mx-auto flex justify-between items-center">
        {/* Logo on the left */}
        <div className="flex items-center">
          <Link href="/">
            <img
              src="/uploads/logo.png"
              alt="Logo"
              className="w-12 h-12 object-contain"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden sm:flex items-center space-x-6">
          {renderMenuItems()}

          {!isLoggedIn ? (
            <Link href="/login">
              <span className="text-gray-700 hover:text-blue-600">Login</span>
            </Link>
          ) : (
            <>
              <Link href="/dashboard">
                <span className="text-gray-700 hover:text-blue-600">Dashboard</span>
              </Link>
              <button
                className="text-gray-700 hover:text-blue-600"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}

          {/* Search */}
          {isSearchVisible ? (
            <form onSubmit={handleSearchSubmit} className="flex items-center">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded text-sm"
              />
            </form>
          ) : (
            <button
              className="text-gray-700 hover:text-blue-600"
              onClick={toggleSearchVisibility}
            >
              <FiSearch size={16} />
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="sm:hidden">
          <button
            className="text-gray-700"
            onClick={toggleMobileMenu}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`sm:hidden ${isMobileMenuOpen ? 'block' : 'hidden'} mt-4 border-t border-gray-200 pt-4`}>
        {renderMenuItems(true)}

        {!isLoggedIn ? (
          <Link href="/login">
            <span className="block text-gray-700 hover:text-blue-600 px-3 py-2">Login</span>
          </Link>
        ) : (
          <>
            <Link href="/dashboard">
              <span className="block text-gray-700 hover:text-blue-600 px-3 py-2">Dashboard</span>
            </Link>
            <button
              className="block text-gray-700 hover:text-blue-600 px-3 py-2 text-left w-full"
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
