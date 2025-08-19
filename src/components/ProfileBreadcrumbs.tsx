"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaHome, FaChevronRight, FaUser } from 'react-icons/fa';
import { extractIdFromSlug, extractNameFromSlug } from '@/utils/slugUtils';

interface User {
    id: number;
    name: string;
    profession?: string;
}

interface ProfileBreadcrumbsProps {
    className?: string;
}

export default function ProfileBreadcrumbs({ className = '' }: ProfileBreadcrumbsProps) {
    const pathname = usePathname();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // Extract user ID and name from pathname like /profiles/john-doe-123 or legacy /profiles/123
    const legacyIdMatch = pathname?.match(/^\/profiles\/(\d+)$/);
    const slugMatch = pathname?.match(/^\/profiles\/(.+)$/);

    let userId: string | null = null;
    let initialUserName: string | null = null;

    if (legacyIdMatch) {
        // Legacy numeric ID format
        userId = legacyIdMatch[1];
    } else if (slugMatch) {
        // New slug format
        const slug = slugMatch[1];
        userId = extractIdFromSlug(slug)?.toString() || null;
        initialUserName = extractNameFromSlug(slug);
    }

    useEffect(() => {
        if (!userId) {
            setLoading(false);
            return;
        }

        async function fetchUserData() {
            try {
                console.log('Fetching user data for ID:', userId);
                const res = await fetch(`/api/get-user-by-id/${userId}`);
                console.log('Response status:', res.status);

                if (res.ok) {
                    const userData = await res.json();
                    console.log('User data:', userData);
                    setUser(userData);
                } else {
                    console.error('Response not ok:', await res.text());
                    // Set a fallback user using the name from slug if available
                    setUser({
                        id: parseInt(userId || '0'),
                        name: initialUserName || 'Professional Profile',
                        profession: 'Loading...'
                    });
                }
            } catch (error) {
                console.error('Failed to fetch user data for breadcrumbs:', error);
                // Set a fallback user using the name from slug if available
                setUser({
                    id: parseInt(userId || '0'),
                    name: initialUserName || 'Professional Profile',
                    profession: 'Profile'
                });
            } finally {
                setLoading(false);
            }
        }

        fetchUserData();
    }, [userId, initialUserName]);

    // If no userId found, fallback to regular breadcrumbs
    if (!userId) {
        const breadcrumbs = [
            { label: 'Home', href: '/' },
            { label: 'Professionals', href: '/profiles' }
        ];

        return (
            <nav className={`breadcrumbs relative bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200 shadow-sm py-4 px-4 sm:px-6 ${className}`} aria-label="Breadcrumb">
                <div className="absolute inset-0 opacity-30 pointer-events-none">
                    <div className="w-full h-full bg-gradient-to-r from-blue-50 via-transparent to-red-50"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <ol className="flex items-center space-x-1 sm:space-x-2 text-sm">
                        {breadcrumbs.map((crumb, index) => (
                            <li key={crumb.href} className="flex items-center">
                                {index === 0 ? (
                                    <Link
                                        href={crumb.href}
                                        className="group flex items-center text-blue-700 hover:text-red-600 transition-all duration-300 ease-in-out transform hover:scale-105"
                                    >
                                        <div className="bg-blue-100 group-hover:bg-red-100 p-2 rounded-full transition-colors duration-300 shadow-sm">
                                            <FaHome className="h-4 w-4" />
                                        </div>
                                        <span className="ml-2 font-medium hidden sm:inline">{crumb.label}</span>
                                    </Link>
                                ) : (
                                    <span className="text-gray-800 font-semibold text-sm">{crumb.label}</span>
                                )}
                                {index < breadcrumbs.length - 1 && (
                                    <div className="mx-3 flex-shrink-0">
                                        <FaChevronRight className="h-3 w-3 text-slate-400" />
                                    </div>
                                )}
                            </li>
                        ))}
                    </ol>
                </div>
            </nav>
        );
    }

    // Show loading state with skeleton
    if (loading) {
        return (
            <nav className={`breadcrumbs relative bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200 shadow-sm py-4 px-4 sm:px-6 ${className}`} aria-label="Breadcrumb">
                {/* Subtle background pattern */}
                <div className="absolute inset-0 opacity-30 pointer-events-none">
                    <div className="w-full h-full bg-gradient-to-r from-blue-50 via-transparent to-red-50"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <ol className="flex items-center space-x-1 sm:space-x-2 text-sm animate-pulse">
                        <li className="flex items-center">
                            <div className="bg-gray-200 h-8 w-20 rounded-full"></div>
                        </li>
                        <li className="flex items-center">
                            <FaChevronRight className="h-3 w-3 text-slate-400 mx-3" />
                            <div className="bg-gray-200 h-6 w-24 rounded"></div>
                        </li>
                        <li className="flex items-center">
                            <FaChevronRight className="h-3 w-3 text-slate-400 mx-3" />
                            <div className="bg-gray-200 h-6 w-32 rounded"></div>
                        </li>
                    </ol>
                </div>
            </nav>
        );
    }

    // Fallback if no user data
    if (!user) {
        return (
            <nav className={`breadcrumbs relative bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200 shadow-sm py-4 px-4 sm:px-6 ${className}`} aria-label="Breadcrumb">
                <div className="absolute inset-0 opacity-30 pointer-events-none">
                    <div className="w-full h-full bg-gradient-to-r from-blue-50 via-transparent to-red-50"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <ol className="flex items-center space-x-1 sm:space-x-2 text-sm">
                        <li>
                            <Link
                                href="/"
                                className="group flex items-center text-blue-700 hover:text-red-600 transition-all duration-300 ease-in-out transform hover:scale-105"
                                title="Go to Home"
                            >
                                <div className="bg-blue-100 group-hover:bg-red-100 p-2 rounded-full transition-colors duration-300 shadow-sm">
                                    <FaHome className="h-4 w-4" />
                                </div>
                                <span className="ml-2 font-medium hidden sm:inline group-hover:text-red-600">
                                    Home
                                </span>
                            </Link>
                        </li>
                        <li className="flex items-center">
                            <FaChevronRight className="h-3 w-3 text-slate-400 mx-3" />
                            <Link
                                href="/profiles"
                                className="px-3 py-2 rounded-lg text-blue-700 hover:text-red-600 hover:bg-white hover:shadow-md transition-all duration-300 ease-in-out transform hover:scale-105 font-medium"
                                title="Go to Professionals"
                            >
                                Professionals
                            </Link>
                        </li>
                        <li className="flex items-center">
                            <FaChevronRight className="h-3 w-3 text-slate-400 mx-3" />
                            <div className="flex items-center bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-2 rounded-full border border-blue-200 shadow-sm">
                                <FaUser className="h-3 w-3 text-gray-600 mr-2" />
                                <span className="text-gray-800 font-semibold text-sm">
                                    Profile Details
                                </span>
                            </div>
                        </li>
                    </ol>
                </div>
            </nav>
        );
    }

    return (
        <nav className={`breadcrumbs relative bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200 shadow-sm py-4 px-4 sm:px-6 ${className}`} aria-label="Breadcrumb">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-30 pointer-events-none">
                <div className="w-full h-full bg-gradient-to-r from-blue-50 via-transparent to-red-50"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <ol className="flex items-center space-x-1 sm:space-x-2 text-sm">
                    {/* Home */}
                    <li>
                        <Link
                            href="/"
                            className="group flex items-center text-blue-700 hover:text-red-600 transition-all duration-300 ease-in-out transform hover:scale-105"
                            title="Go to Home"
                        >
                            <div className="bg-blue-100 group-hover:bg-red-100 p-2 rounded-full transition-colors duration-300 shadow-sm">
                                <FaHome className="h-4 w-4" />
                            </div>
                            <span className="ml-2 font-medium hidden sm:inline group-hover:text-red-600">
                                Home
                            </span>
                        </Link>
                    </li>

                    {/* Professionals */}
                    <li className="flex items-center">
                        <FaChevronRight className="h-3 w-3 text-slate-400 mx-3 transition-colors duration-300" />
                        <Link
                            href="/profiles"
                            className="group px-3 py-2 rounded-lg text-blue-700 hover:text-red-600 hover:bg-white hover:shadow-md transition-all duration-300 ease-in-out transform hover:scale-105 font-medium"
                            title="Go to Professionals"
                        >
                            Professionals
                        </Link>
                    </li>

                    {/* User Name & Profession */}
                    <li className="flex items-center">
                        <FaChevronRight className="h-3 w-3 text-slate-400 mx-3 transition-colors duration-300" />
                        <div className="flex items-center bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-2 rounded-full border border-blue-200 shadow-sm">
                            <FaUser className="h-3 w-3 text-blue-600 mr-2" />
                            <div className="flex flex-col sm:flex-row sm:items-center">
                                <span className="text-gray-800 font-semibold text-sm truncate max-w-32 sm:max-w-none">
                                    {user.name}
                                </span>
                                {user.profession && (
                                    <>
                                        <span className="hidden sm:inline text-gray-500 mx-1">•</span>
                                        <span className="text-blue-700 text-xs sm:text-sm font-medium bg-blue-100 px-2 py-0.5 rounded-full mt-1 sm:mt-0">
                                            {user.profession}
                                        </span>
                                    </>
                                )}
                            </div>
                        </div>
                    </li>
                </ol>
            </div>
        </nav>
    );
}
