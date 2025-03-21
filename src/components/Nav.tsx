"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Audiowide } from "next/font/google";
import { Black_Ops_One } from "next/font/google";
import { useRef } from 'react';
const blackOps = Black_Ops_One({ weight: "400", subsets: ["latin"] });
const audiowide = Audiowide({ weight: "400", subsets: ["latin"] });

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
  { id: 2, title: 'About', url: '/about-lepc', position: 2, parent_id: null, inactive: false },
  { id: 3, title: 'Services', url: '/services', position: 3, parent_id: null, inactive: false, children: [
    { id: 4, title: 'Extended Sales Partner', url: '/services/extended-sales-partner', position: 1, parent_id: 3, inactive: false },
    { id: 5, title: 'Procurement Partner', url: '/services/procurement-partner', position: 2, parent_id: 3, inactive: false },
  ] },
  { id: 6, title: 'Contact', url: '/contact', position: 4, parent_id: null, inactive: false },
  { id: 7, title: 'Achieve With Us', url: '/achieve-with-us', position: 5, parent_id: null, inactive: false },
];


const Nav = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState<Set<number>>(new Set());
  const { isLoggedIn, logout } = useAuth();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [currentDate, setCurrentDate] = useState<string>('');
  const navRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Get the current date in California (UTC-8 or UTC-7 depending on daylight saving)
    const californiaTime = new Date().toLocaleString('en-US', {
      timeZone: 'America/Los_Angeles',
    });
    setCurrentDate(californiaTime);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?query=${encodeURIComponent(searchQuery)}`);
    }
  };

  const toggleDropdown = (id: number) => {
    setOpenDropdowns((prev) => {
      const newDropdowns = new Set<number>();
  
      if (prev.has(id)) {
        // Close dropdown if it's already open
        prev.delete(id);
      } else {
        // Open the clicked dropdown
        newDropdowns.add(id);
      }
  
      return newDropdowns;
    });
  };
  
  const handleChildItemClick = (url: string) => {
    setOpenDropdowns(new Set()); // Close all dropdowns
    router.push(url); // Navigate to the child item’s URL
  };
  
  
  const toggleMobileMenu = () => {
    console.log('Toggling mobile menu:', !isMobileMenuOpen);  // Log state of mobile menu
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdowns(new Set()); // Close dropdowns when clicking outside
        setIsMobileMenuOpen(false);  // Close mobile menu if open
      }
    };
  
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  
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
            className={`${audiowide.className} block px-3 py-2 rounded-md cursor-pointer ${
              isMobile ? 'text-white hover:bg-gray-700' : 'text-blue-800 hover:text-emerald-600'
            }`}
            onClick={() => (item.children ? toggleDropdown(item.id) : handleNavigation(item.url))}
          >
            {item.title}
          </div>
  
          {/* Only show dropdown if item has children */}
          {item.children && (
            <div
              className={`bg-slate-800 p-2 rounded-md shadow-lg mt-2 ${
                openDropdowns.has(item.id) ? 'block' : 'hidden'
              } ${isMobile ? 'w-full' : 'absolute w-64'}`}
              style={isMobile ? {} : { top: '100%', left: '0' }}
            >
              <ul className="list-none space-y-2">
                {item.children.map((subItem) => (
                  <li key={subItem.id}>
                    <Link
                      href={subItem.url}
                      className={`${audiowide.className} block px-3 py-2 rounded-md text-sky-400 hover:text-emerald-400`}
                      onClick={() => handleChildItemClick(subItem.url)} // Close dropdown and navigate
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
   <nav ref={navRef} className="bg-slate-100 p-2 relative z-50 pr-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo/Text on the left */}
        <div className="flex items-center space-x-4">
  {/* Logo Text */}
  <div className="flex flex-col items-start space-y-1 ml-8">
    <div className="text-2xl font-extrabold text-blue-800">LEPC</div>
  
  </div>

  {/* Right-side content */}
  <div className="flex flex-col text-xs sm:text-sm text-gray-600 ml-4">
    {/* New Text Added */}
    <div className="text-xl font-semibold">Leading Edge Products & Consumables</div>
    <div className="text-xs italic">"Your Strategic Partner for Market Expansion and Procurement"</div>
  </div>
</div>


        {/* Right-side content (City Codes and Date/Time) */}
        <div className="flex items-center space-x-4  mr-2">
          <div className="text-xs sm:text-sm text-gray-600">
            DL BR SA LN TK NY SF BJ
          </div>
          <div className="ml-4 text-xs sm:text-sm text-gray-600">{currentDate}</div>
        </div>
      </div>

      {/* Navigation Menu Below Logo */}
      <div className="flex flex-col items-center mt-4 w-full">
        {/* Desktop Navigation */}
        <div className="hidden sm:flex items-center space-x-8">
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

        {/* Mobile Navigation and Hamburger */}
        <div className="sm:hidden flex flex-col items-center w-full">
          <button
            className="text-blue-800 hover:text-emerald-600 focus:outline-none mb-2"
            onClick={toggleMobileMenu}
          >
            <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
          <div className={`w-full ${isMobileMenuOpen ? 'block' : 'hidden'} bg-gray-800`}>
            {renderMenuItems(staticMenuItems, true)}
            {!isLoggedIn ? (
              <Link href="/login">
                <p className={`${audiowide.className} text-slate-100 block hover:bg-red-600 px-3 py-2 w-full text-left`}>Login</p>
              </Link>
            ) : (
              <>
                <Link href="/dashboard">
                  <p className={`${audiowide.className} text-slate-100 block hover:bg-red-600 px-3 py-2 w-full text-left`}>Dashboard</p>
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
        </div>
      </div>
    </nav>
  );
};

export default Nav;
