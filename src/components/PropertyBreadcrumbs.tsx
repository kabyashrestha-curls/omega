"use client";

import React from 'react';
import Link from 'next/link';
import { FaHome, FaChevronRight, FaBuilding } from 'react-icons/fa';
import { IconType } from 'react-icons';

interface BreadcrumbItem {
    label: string;
    href: string;
    icon?: IconType;
}

interface PropertyBreadcrumbsProps {
    propertyTitle?: string;
    category?: string;
    propertyType?: string;
    className?: string;
}

const PropertyBreadcrumbs: React.FC<PropertyBreadcrumbsProps> = ({
    propertyTitle,
    category,
    propertyType,
    className = ''
}) => {
    const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Home', href: '/', icon: FaHome },
        { label: 'Properties', href: '/find-properties', icon: FaBuilding },
    ];

    // Add category if available
    if (category) {
        breadcrumbs.push({
            label: category,
            href: `/find-properties?category=${encodeURIComponent(category)}`
        });
    }

    // Add property type if available and different from category
    if (propertyType && propertyType !== category) {
        breadcrumbs.push({
            label: propertyType,
            href: `/find-properties?propertyType=${encodeURIComponent(propertyType)}`
        });
    }

    // Add current property title
    if (propertyTitle) {
        const truncatedTitle = propertyTitle.length > 40
            ? propertyTitle.substring(0, 40) + '...'
            : propertyTitle;
        breadcrumbs.push({ label: truncatedTitle, href: '#' });
    }

    return (
        <nav className={`property-breadcrumbs bg-gray-50 border-b border-gray-300 py-3 px-4 sm:px-6 ${className}`} aria-label="Breadcrumb">
            <ol className="flex items-center space-x-1 sm:space-x-3 text-sm text-gray-500 flex-wrap">
                {breadcrumbs.map((crumb, index) => {
                    const isLast = index === breadcrumbs.length - 1;
                    const Icon = crumb.icon;

                    return (
                        <li key={index} className="flex items-center">
                            {isLast ? (
                                <span className="text-gray-800 font-semibold flex items-center">
                                    {Icon && <Icon className="h-4 w-4 mr-1 text-gray-600" />}
                                    <span className="truncate max-w-xs sm:max-w-md" title={propertyTitle}>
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

export default PropertyBreadcrumbs;
