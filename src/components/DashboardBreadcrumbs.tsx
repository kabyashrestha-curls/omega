"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaHome, FaChevronRight, FaTachometerAlt, FaPlus, FaEdit, FaList, FaCog } from 'react-icons/fa';
import { IconType } from 'react-icons';

interface BreadcrumbItem {
    label: string;
    href: string;
    icon?: IconType;
}

interface DashboardBreadcrumbsProps {
    className?: string;
}

const DashboardBreadcrumbs: React.FC<DashboardBreadcrumbsProps> = ({
    className = ''
}) => {
    const pathname = usePathname();

    const generateDashboardBreadcrumbs = (): BreadcrumbItem[] => {
        if (!pathname) return [];

        const pathSegments = pathname.split('/').filter(segment => segment !== '');
        const breadcrumbs: BreadcrumbItem[] = [
            { label: 'Home', href: '/', icon: FaHome },
            { label: 'Dashboard', href: '/dashboard', icon: FaTachometerAlt },
        ];

        let currentPath = '';
        // Skip the first segment (which is 'dashboard')
        pathSegments.slice(1).forEach((segment, index) => {
            currentPath += `/${pathSegments[0]}/${segment}`; // Build path from dashboard

            // Custom labels for dashboard paths
            const dashboardLabels: { [key: string]: { label: string; icon?: IconType } } = {
                'add-property': { label: 'Add Property', icon: FaPlus },
                'edit-property': { label: 'Edit Property', icon: FaEdit },
                'add-list': { label: 'Add Listing', icon: FaPlus },
                'edit-list': { label: 'Edit Listing', icon: FaEdit },
                'add-post': { label: 'Add Post', icon: FaPlus },
                'edit-post': { label: 'Edit Post', icon: FaEdit },
                'manage-listings': { label: 'Manage Listings', icon: FaList },
                'manage-properties': { label: 'Manage Properties', icon: FaList },
                'manage-posts': { label: 'Manage Posts', icon: FaList },
                'categories': { label: 'Categories', icon: FaCog },
                'add-category': { label: 'Add Category', icon: FaPlus },
                'settings': { label: 'Settings', icon: FaCog },
                'profile': { label: 'Profile', icon: FaCog },
            };

            let label = segment.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            let icon: IconType | undefined = undefined;

            if (dashboardLabels[segment]) {
                label = dashboardLabels[segment].label;
                icon = dashboardLabels[segment].icon;
            }

            // For dynamic routes (like [id]), show the actual value
            if (segment.match(/^\d+$/) || segment.length > 20) {
                label = decodeURIComponent(segment);
                if (label.length > 30) {
                    label = label.substring(0, 30) + '...';
                }
                icon = undefined;
            }

            breadcrumbs.push({ label, href: currentPath, icon });
        });

        return breadcrumbs;
    };

    const breadcrumbs = generateDashboardBreadcrumbs();

    // Don't show breadcrumbs if we're only at /dashboard
    if (breadcrumbs.length <= 2 && pathname === '/dashboard') {
        return null;
    }

    return (
        <nav className={`dashboard-breadcrumbs bg-gray-50 border-b border-gray-300 py-3 px-4 sm:px-6 ${className}`} aria-label="Dashboard Breadcrumb">
            <ol className="flex items-center space-x-1 sm:space-x-3 text-sm text-gray-500">
                {breadcrumbs.map((crumb, index) => {
                    const isLast = index === breadcrumbs.length - 1;
                    const Icon = crumb.icon;

                    return (
                        <li key={crumb.href} className="flex items-center">
                            {isLast ? (
                                <span className="text-gray-800 font-semibold flex items-center">
                                    {Icon && <Icon className="h-4 w-4 mr-2 text-gray-600" />}
                                    <span className="truncate max-w-xs sm:max-w-none">
                                        {crumb.label}
                                    </span>
                                </span>
                            ) : (
                                <Link
                                    href={crumb.href}
                                    className="text-gray-500 hover:text-gray-700 transition-colors duration-200 flex items-center group"
                                    title={`Go to ${crumb.label}`}
                                >
                                    {Icon && <Icon className="h-4 w-4 mr-2 text-gray-400 group-hover:text-gray-600" />}
                                    <span className={index === 0 ? "hidden sm:inline" : ""}>{crumb.label}</span>
                                </Link>
                            )}

                            {!isLast && (
                                <FaChevronRight className="h-3 w-3 text-gray-400 mx-2 flex-shrink-0" />
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
};

export default DashboardBreadcrumbs;
