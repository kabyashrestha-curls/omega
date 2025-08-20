"use client";

import React from 'react';
import Link from 'next/link';
import { FaHome, FaChevronRight, FaList } from 'react-icons/fa';
import { IconType } from 'react-icons';

interface BreadcrumbItem {
    label: string;
    href: string;
    icon?: IconType;
}

interface ListingBreadcrumbsProps {
    listingTitle?: string;
    category?: string;
    listingType?: 'list' | 'activity' | 'activation';
    className?: string;
}

const ListingBreadcrumbs: React.FC<ListingBreadcrumbsProps> = ({
    listingTitle,
    category,
    listingType = 'list',
    className = ''
}) => {
    const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Home', href: '/', icon: FaHome },
    ];

    // Add appropriate section based on listing type
    switch (listingType) {
        case 'activity':
            breadcrumbs.push({ label: 'Activities', href: '/activities', icon: FaList });
            break;
        case 'activation':
            breadcrumbs.push({ label: 'Activations', href: '/activations', icon: FaList });
            break;
        default:
            breadcrumbs.push({ label: 'Listings', href: '/all-lists', icon: FaList });
    }

    // Add category if available
    if (category) {
        const categoryUrl = listingType === 'activity'
            ? `/activities?category=${encodeURIComponent(category)}`
            : listingType === 'activation'
                ? `/activations?category=${encodeURIComponent(category)}`
                : `/all-lists?category=${encodeURIComponent(category)}`;

        breadcrumbs.push({
            label: category,
            href: categoryUrl
        });
    }

    // Add current listing title
    if (listingTitle) {
        const truncatedTitle = listingTitle.length > 40
            ? listingTitle.substring(0, 40) + '...'
            : listingTitle;
        breadcrumbs.push({ label: truncatedTitle, href: '#' });
    }

    return (
        <nav className={`listing-breadcrumbs bg-gray-50 border-b border-gray-300 py-3 px-4 sm:px-6 ${className}`} aria-label="Breadcrumb">
            <ol className="flex items-center space-x-1 sm:space-x-3 text-sm text-gray-500 flex-wrap">
                {breadcrumbs.map((crumb, index) => {
                    const isLast = index === breadcrumbs.length - 1;
                    const Icon = crumb.icon;

                    return (
                        <li key={index} className="flex items-center">
                            {isLast ? (
                                <span className="text-gray-800 font-semibold flex items-center">
                                    {Icon && <Icon className="h-4 w-4 mr-1 text-gray-600" />}
                                    <span className="truncate max-w-xs sm:max-w-md" title={listingTitle}>
                                        {crumb.label}
                                    </span>
                                </span>
                            ) : (
                                <Link
                                    href={crumb.href}
                                    className="text-gray-500 hover:text-gray-700 transition-colors duration-200 flex items-center group"
                                    title={`Go to ${crumb.label}`}
                                >
                                    {Icon && <Icon className="h-4 w-4 mr-1 text-gray-400 group-hover:text-gray-600" />}
                                    <span className={index === 0 ? "hidden sm:inline ml-1" : ""}>{crumb.label}</span>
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

export default ListingBreadcrumbs;
