"use client";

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
    className = ''
}) => {
    const pathname = usePathname();
    const [userProfileData, setUserProfileData] = useState<{ name: string; profession: string } | null>(null);
    const [loading, setLoading] = useState(false);

    // Function to fetch user profile data for breadcrumbs
    const fetchUserProfileData = async (userId: string) => {
        if (loading) return; // Prevent duplicate calls

        setLoading(true);
        try {
            const response = await fetch(`/api/get-user-by-id/${userId}`);
            if (response.ok) {
                const userData = await response.json();
                console.log('Breadcrumb: Fetched user data:', userData); // Debug log
                if (userData.name && userData.profession) {
                    setUserProfileData({
                        name: userData.name,
                        profession: userData.profession
                    });
                    console.log('Breadcrumb: Set user profile data:', userData.name, userData.profession); // Debug log
                }
            } else {
                console.log('Breadcrumb: Failed to fetch user data, status:', response.status);
            }
        } catch (error) {
            console.error('Error fetching user profile data for breadcrumbs:', error);
        } finally {
            setLoading(false);
        }
    };

    // Check if we're on a user profile page and fetch data
    useEffect(() => {
        console.log('Breadcrumb useEffect: pathname changed to:', pathname);
        setUserProfileData(null); // Reset data first

        const profileMatch = pathname?.match(/^\/profiles\/(\d+)$/);
        if (profileMatch) {
            const userId = profileMatch[1];
            console.log('Breadcrumb: Detected user profile page, userId:', userId);
            fetchUserProfileData(userId);
        } else {
            console.log('Breadcrumb: Not a user profile page');
        }
    }, [pathname]);

    // Log when user profile data changes
    useEffect(() => {
        if (userProfileData) {
            console.log('Breadcrumb: User profile data updated:', userProfileData);
        }
    }, [userProfileData]);

    // Function to generate breadcrumbs based on pathname
    const generateBreadcrumbs = (): BreadcrumbItem[] => {
        if (customItems) {
            return showHome ? [{ label: 'Home', href: '/' }, ...customItems] : customItems;
        }

        if (!pathname) return [];

        const pathSegments = pathname.split('/').filter(segment => segment !== '');
        const breadcrumbs: BreadcrumbItem[] = [];

        if (showHome) {
            breadcrumbs.push({ label: 'Home', href: '/' });
        }

        let currentPath = '';
        pathSegments.forEach((segment, index) => {
            currentPath += `/${segment}`;

            // Create readable labels for common paths
            let label = segment.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

            // Custom labels for specific paths
            const customLabels: { [key: string]: string } = {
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
                'activities': 'Activities',
                'activations': 'Activations',
                'all-lists': 'All Listings',
                'categories': 'Categories',
                'add-category': 'Add Category',
                'projects': 'Projects',
                'services': 'Services',
                'tour-details': 'Tour Details',
                'booking-details': 'Booking Details',
                'qsl-gallery': 'QSL Gallery',
            };

            if (customLabels[segment]) {
                label = customLabels[segment];
            }

            // For dynamic routes (like [slug] or [id]), keep the actual value
            if (segment.match(/^\d+$/) || segment.length > 20) {
                // If it's a number or very long, it's likely an ID or slug

                // Special handling for user profile pages
                const isUserProfilePath = currentPath.match(/^\/profiles\/\d+$/);
                const isCurrentSegmentUserId = segment.match(/^\d+$/) && pathSegments[index - 1] === 'profiles';

                console.log('Breadcrumb generation:', {
                    segment,
                    currentPath,
                    isUserProfilePath: !!isUserProfilePath,
                    isCurrentSegmentUserId,
                    userProfileData,
                    pathSegments,
                    index
                });

                if (isUserProfilePath && isCurrentSegmentUserId) {
                    if (userProfileData) {
                        label = `${userProfileData.profession} - ${userProfileData.name}`;
                        console.log('Breadcrumb: Using user profile data, label:', label);
                    } else if (loading) {
                        label = 'Loading...';
                        console.log('Breadcrumb: Still loading user data');
                    } else {
                        // Fallback - still show user ID if data not available
                        label = `User #${segment}`;
                        console.log('Breadcrumb: Using fallback user label');
                    }
                } else {
                    label = decodeURIComponent(segment);
                    if (label.length > 30) {
                        label = label.substring(0, 30) + '...';
                    }
                    console.log('Breadcrumb: Using default label:', label);
                }
            }

            breadcrumbs.push({ label, href: currentPath });
        });

        return breadcrumbs;
    };

    // Generate breadcrumbs - this will re-run when userProfileData changes
    const breadcrumbs = useMemo(() => {
        console.log('Breadcrumb: Regenerating breadcrumbs, userProfileData:', userProfileData);
        return generateBreadcrumbs();
    }, [pathname, customItems, showHome, userProfileData, loading]);

    if (breadcrumbs.length <= 1 && (!pathname || pathname === '/')) {
        return null; // Don't show breadcrumbs on home page with only home item
    }

    return (
        <nav className={`breadcrumbs relative bg-gradient-to-r from-slate-50 via-white to-slate-50 border-b border-slate-200 shadow-sm overflow-x-auto ${className}`} aria-label="Breadcrumb">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50/20 via-transparent to-indigo-50/20 pointer-events-none"></div>

            {/* Container with full responsive design */}
            <div className="relative z-10 max-w-full">
                <div className="px-2 py-3 sm:px-4 sm:py-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16">
                    <div className="max-w-screen-2xl mx-auto">
                        <ol className="flex items-center min-w-0 space-x-1 sm:space-x-2 md:space-x-3 lg:space-x-4 xl:space-x-5">
                            {breadcrumbs.map((crumb, index) => {
                                const isLast = index === breadcrumbs.length - 1;
                                const isFirst = index === 0;

                                return (
                                    <li key={crumb.href} className={`flex items-center ${isLast ? 'min-w-0 flex-1' : 'flex-shrink-0'}`}>
                                        {isFirst && crumb.label === 'Home' ? (
                                            <Link
                                                href={crumb.href}
                                                className="group flex items-center text-blue-600 hover:text-blue-700 transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded-lg p-1"
                                                title="Go to Home"
                                            >
                                                <div className="bg-blue-100 group-hover:bg-blue-200 p-1.5 sm:p-2 md:p-2.5 rounded-full transition-all duration-300 shadow-sm group-hover:shadow-md">
                                                    <FaHome className="h-3 w-3 sm:h-4 sm:w-4 md:h-4 md:w-4 lg:h-5 lg:w-5 xl:h-5 xl:w-5 text-blue-600" />
                                                </div>
                                                <span className="ml-1 sm:ml-2 md:ml-2 lg:ml-3 font-medium text-xs sm:text-sm md:text-base lg:text-base xl:text-lg 2xl:text-xl hidden sm:inline group-hover:text-blue-700 transition-colors duration-300">
                                                    {crumb.label}
                                                </span>
                                            </Link>
                                        ) : isLast ? (
                                            <div className="flex items-center bg-gradient-to-r from-slate-100 to-slate-50 px-2 sm:px-3 md:px-4 lg:px-5 py-1 sm:py-1.5 md:py-2 lg:py-2.5 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 min-w-0 max-w-full">
                                                <div className="flex items-center space-x-1.5 sm:space-x-2 md:space-x-3 min-w-0 w-full">
                                                    <div className="h-2 w-2 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex-shrink-0"></div>
                                                    <span className="text-slate-800 font-semibold text-xs sm:text-sm md:text-base lg:text-base xl:text-lg 2xl:text-xl truncate min-w-0 flex-1">
                                                        {crumb.label}
                                                    </span>
                                                </div>
                                            </div>
                                        ) : (
                                            <Link
                                                href={crumb.href}
                                                className="group px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-lg text-blue-600 hover:text-blue-700 hover:bg-blue-50 transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 font-medium text-xs sm:text-sm md:text-base lg:text-base xl:text-lg 2xl:text-xl"
                                                title={`Go to ${crumb.label}`}
                                            >
                                                <span className="group-hover:underline decoration-2 underline-offset-2 truncate">
                                                    {crumb.label}
                                                </span>
                                            </Link>
                                        )}

                                        {!isLast && (
                                            <div className="mx-1 sm:mx-2 md:mx-3 flex-shrink-0">
                                                <FaChevronRight className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4 xl:h-4 xl:w-4 text-slate-400 transition-colors duration-300" />
                                            </div>
                                        )}
                                    </li>
                                );
                            })}
                        </ol>
                    </div>
                </div>
            </div>

            {/* Bottom accent line */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500/20 via-indigo-500/40 to-blue-500/20"></div>
        </nav>
    );
};

export default Breadcrumbs;
