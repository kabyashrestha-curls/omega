"use client";

import React from 'react';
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
                label = decodeURIComponent(segment);
                if (label.length > 30) {
                    label = label.substring(0, 30) + '...';
                }
            }

            breadcrumbs.push({ label, href: currentPath });
        });

        return breadcrumbs;
    };

    const breadcrumbs = generateBreadcrumbs();

    if (breadcrumbs.length <= 1 && (!pathname || pathname === '/')) {
        return null; // Don't show breadcrumbs on home page with only home item
    }

    return (
        <nav className={`breadcrumbs relative bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200 shadow-sm py-4 px-4 sm:px-6 ${className}`} aria-label="Breadcrumb">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-30 pointer-events-none">
                <div className="w-full h-full bg-gradient-to-r from-blue-50 via-transparent to-red-50"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <ol className="flex items-center space-x-1 sm:space-x-2 text-sm">
                    {breadcrumbs.map((crumb, index) => {
                        const isLast = index === breadcrumbs.length - 1;

                        return (
                            <li key={crumb.href} className="flex items-center">
                                {index === 0 && crumb.label === 'Home' ? (
                                    <Link
                                        href={crumb.href}
                                        className="group flex items-center text-blue-700 hover:text-red-600 transition-all duration-300 ease-in-out transform hover:scale-105"
                                        title="Go to Home"
                                    >
                                        <div className="bg-blue-100 group-hover:bg-red-100 p-2 rounded-full transition-colors duration-300 shadow-sm">
                                            <FaHome className="h-4 w-4" />
                                        </div>
                                        <span className="ml-2 font-medium hidden sm:inline group-hover:text-red-600">
                                            {crumb.label}
                                        </span>
                                    </Link>
                                ) : isLast ? (
                                    <div className="flex items-center bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-2 rounded-full border border-blue-200 shadow-sm">
                                        <span className="text-gray-800 font-semibold text-sm truncate max-w-xs sm:max-w-none">
                                            {crumb.label}
                                        </span>
                                    </div>
                                ) : (
                                    <Link
                                        href={crumb.href}
                                        className="group px-3 py-2 rounded-lg text-blue-700 hover:text-red-600 hover:bg-white hover:shadow-md transition-all duration-300 ease-in-out transform hover:scale-105 font-medium truncate max-w-xs sm:max-w-none"
                                        title={`Go to ${crumb.label}`}
                                    >
                                        {crumb.label}
                                    </Link>
                                )}

                                {!isLast && (
                                    <div className="mx-3 flex-shrink-0">
                                        <FaChevronRight className="h-3 w-3 text-slate-400 transition-colors duration-300 group-hover:text-slate-600" />
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </div>
        </nav>
    );
};

export default Breadcrumbs;
