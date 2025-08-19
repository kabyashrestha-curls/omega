"use client";

import React from 'react';
import Link from 'next/link';
import { FaHome, FaChevronRight, FaBlog, FaNewspaper } from 'react-icons/fa';

interface BreadcrumbItem {
    label: string;
    href: string;
    icon?: React.ComponentType<any>;
}

interface BlogBreadcrumbsProps {
    postTitle?: string;
    category?: string;
    className?: string;
}

const BlogBreadcrumbs: React.FC<BlogBreadcrumbsProps> = ({
    postTitle = '',
    category = '',
    className = ''
}) => {
    const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Home', href: '/', icon: FaHome },
        { label: 'Blog', href: '/blog', icon: FaBlog }
    ];

    if (category) {
        breadcrumbs.push({
            label: category.charAt(0).toUpperCase() + category.slice(1),
            href: `/blog/categories/${encodeURIComponent(category.toLowerCase())}`,
            icon: FaNewspaper
        });
    }

    if (postTitle) {
        // Truncate title if it's too long
        const truncatedTitle = postTitle.length > 50
            ? postTitle.substring(0, 50) + '...'
            : postTitle;

        breadcrumbs.push({ label: truncatedTitle, href: '#' });
    }

    return (
        <nav className={`blog-breadcrumbs relative bg-gradient-to-r from-green-50 to-teal-50 border-b border-green-200 shadow-sm py-4 px-4 sm:px-6 ${className}`} aria-label="Blog Breadcrumb">
            <div className="absolute inset-0 opacity-30 pointer-events-none">
                <div className="w-full h-full bg-gradient-to-r from-green-100 via-transparent to-teal-100"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <ol className="flex items-center space-x-1 sm:space-x-2 text-sm">
                    {breadcrumbs.map((crumb, index) => {
                        const isLast = index === breadcrumbs.length - 1;
                        const IconComponent = crumb.icon;

                        return (
                            <li key={index} className="flex items-center">
                                {index === 0 ? (
                                    <Link
                                        href={crumb.href}
                                        className="group flex items-center text-green-600 hover:text-green-800 transition-colors duration-200 font-medium"
                                    >
                                        {IconComponent && <IconComponent className="h-4 w-4 mr-1 group-hover:scale-110 transition-transform" />}
                                        {crumb.label}
                                    </Link>
                                ) : isLast ? (
                                    <span className="text-gray-700 font-semibold flex items-center">
                                        {IconComponent && <IconComponent className="h-4 w-4 mr-1" />}
                                        {crumb.label}
                                    </span>
                                ) : (
                                    <Link
                                        href={crumb.href}
                                        className="group flex items-center text-green-600 hover:text-green-800 transition-colors duration-200"
                                    >
                                        {IconComponent && <IconComponent className="h-4 w-4 mr-1 group-hover:scale-110 transition-transform" />}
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

                {/* Progress indicator */}
                {breadcrumbs.length > 2 && (
                    <div className="mt-2 bg-green-200 rounded-full h-1 overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-green-500 to-teal-500 rounded-full transition-all duration-300"
                            style={{ width: `${Math.min((breadcrumbs.length - 1) * 25, 100)}%` }}
                        />
                    </div>
                )}
            </div>
        </nav>
    );
};

export default BlogBreadcrumbs;
