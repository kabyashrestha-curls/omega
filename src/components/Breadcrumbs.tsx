'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaHome, FaChevronRight } from 'react-icons/fa';

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbsProps {
  customItems?: BreadcrumbItem[];
  showHome?: boolean;
  className?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  customItems,
  showHome = true,
  className = '',
}) => {
  const pathname = usePathname();
  const [userProfileData, setUserProfileData] = useState<{ name: string; profession: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchUserProfileData = async (userId: string) => {
    if (loading) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/get-user-by-id/${userId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.name && data.profession) {
          setUserProfileData({ name: data.name, profession: data.profession });
        }
      }
    } catch (err) {
      console.error('Error fetching user profile:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setUserProfileData(null);
    const profileMatch = pathname?.match(/^\/profiles\/(\d+)$/);
    if (profileMatch) fetchUserProfileData(profileMatch[1]);
  }, [pathname]);

  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    if (customItems) return showHome ? [{ label: 'Home', href: '/' }, ...customItems] : customItems;
    if (!pathname) return [];

    const pathSegments = pathname.split('/').filter(Boolean);
    const breadcrumbs: BreadcrumbItem[] = [];
    if (showHome) breadcrumbs.push({ label: 'Home', href: '/' });

    let currentPath = '';
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      let label = segment.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

      const customLabels: Record<string, string> = {
        'find-properties': 'Properties',
        'add-property': 'Add Property',
        'edit-property': 'Edit Property',
        'dashboard': 'Dashboard',
        'profiles': 'Professionals',
        'contact': 'Contact',
        'about': 'About',
        'blog': 'Blog',
        'search': 'Search Results',
        'lists': 'Listings',
        'add-list': 'Add Listing',
        'edit-list': 'Edit Listing',
      };
      if (customLabels[segment]) label = customLabels[segment];

      if (segment.match(/^\d+$/) && pathSegments[index - 1] === 'profiles') {
        if (userProfileData) label = `${userProfileData.profession} - ${userProfileData.name}`;
        else label = loading ? 'Loading...' : `User #${segment}`;
      }

      breadcrumbs.push({ label, href: currentPath });
    });

    return breadcrumbs;
  };

  const breadcrumbs = useMemo(() => generateBreadcrumbs(), [pathname, userProfileData, loading, customItems, showHome]);

  if (breadcrumbs.length <= 1 && (!pathname || pathname === '/')) return null;

  return (
    <nav
      className={`overflow-x-auto bg-slate-100 border-b border-slate-300 ${className}`}
      aria-label="Breadcrumb"
    >
      <div className="px-6 py-1 flex items-center space-x-1 justify-start">
        {breadcrumbs.map((crumb, idx) => {
          const isLast = idx === breadcrumbs.length - 1;
          return (
            <div
              key={crumb.href}
              className="flex items-center min-w-0 text-xs sm:text-xs md:text-sm text-slate-800 font-light"
            >
              {idx === 0 ? (
                <Link
                  href={crumb.href}
                  className="flex items-center hover:text-slate-900 truncate"
                >
                  <FaHome className="mr-1 w-3 h-3 sm:w-3 sm:h-3" />
                  <span className="truncate">{crumb.label}</span>
                </Link>
              ) : isLast ? (
                <span className="truncate">{crumb.label}</span>
              ) : (
                <Link
                  href={crumb.href}
                  className="truncate hover:text-slate-900 transition"
                >
                  {crumb.label}
                </Link>
              )}
              {!isLast && (
                <FaChevronRight className="w-2 h-2 text-slate-500 mx-1 flex-shrink-0" />
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
};

export default Breadcrumbs;
