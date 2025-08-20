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
        <nav
            className={`breadcrumbs relative bg-gray-50 border-b border-gray-300 py-3 px-4 sm:px-6 ${className}`}
            aria-label="Breadcrumb"
        >
            <div className="max-w-7xl mx-auto">
                <ol className="flex items-center space-x-1 sm:space-x-2 text-sm">
                    {breadcrumbs.map((crumb, index) => {
                        const isLast = index === breadcrumbs.length - 1;

                        return (
                            <li key={crumb.href} className="flex items-center">
                                {index === 0 && crumb.label === 'Home' ? (
                                    <Link
                                        href={crumb.href}
                                        className="flex items-center text-gray-500 hover:text-gray-700 transition-colors duration-200 group"
                                        title="Go to Home"
                                    >
                                        <FaHome className="h-4 w-4 mr-1 text-gray-400 group-hover:text-gray-600" />
                                        <span className="hidden sm:inline">
                                            {crumb.label}
                                        </span>
                                    </Link>
                                ) : isLast ? (
                                    <span className="text-gray-800 font-semibold text-sm truncate max-w-xs sm:max-w-none">
                                        {crumb.label}
                                    </span>
                                ) : (
                                    <Link
                                        href={crumb.href}
                                        className="text-gray-500 hover:text-gray-700 transition-colors duration-200 font-medium truncate max-w-xs sm:max-w-none"
                                        title={`Go to ${crumb.label}`}
                                    >
                                        {crumb.label}
                                    </Link>
                                )}

                                {!isLast && (
                                    <FaChevronRight className="h-3 w-3 text-gray-400 mx-2 flex-shrink-0" />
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
