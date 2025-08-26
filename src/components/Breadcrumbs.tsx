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
        <nav className={`overflow-x-auto bg-slate-50 border-b border-slate-200 ${className}`} aria-label="Breadcrumb">
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center space-x-1 sm:space-x-2 md:space-x-3">
                {breadcrumbs.map((crumb, idx) => {
                    const isLast = idx === breadcrumbs.length - 1;

                    return (
                        <div key={crumb.href} className="flex items-center min-w-0">
                            {idx === 0 ? (
                                <Link href={crumb.href} className="flex items-center text-slate-600 hover:text-slate-800 whitespace-nowrap">
                                    <FaHome className="w-4 h-4 sm:w-5 sm:h-5 mr-1" />
                                    <span className="text-xs sm:text-sm md:text-base truncate">{crumb.label}</span>
                                </Link>
                            ) : isLast ? (
                                <span className="flex items-center bg-slate-100 text-slate-700 text-xs sm:text-sm md:text-base font-semibold px-2 py-1 rounded whitespace-nowrap truncate shadow-sm">
                                    {crumb.label}
                                </span>
                            ) : (
                                <Link href={crumb.href} className="text-slate-600 hover:text-slate-800 text-xs sm:text-sm md:text-base truncate whitespace-nowrap px-2 py-1 rounded hover:bg-slate-100 transition">
                                    {crumb.label}
                                </Link>
                            )}
                            {!isLast && <FaChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-slate-400 mx-1 flex-shrink-0" />}
                        </div>
                    );
                })}
            </div>
        </nav>
    );
};

export default Breadcrumbs;
