"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import BookmarkButton from './BookmarkButton';
import { FaMapMarkerAlt, FaDollarSign, FaRulerCombined, FaStar, FaFire, FaCrown } from 'react-icons/fa';

interface Property {
    id: number;
    title: string;
    description: string;
    price: number;
    location: string;
    area: number;
    images: string[];
    slug: string;
    category?: string;
    property_type?: string;
    transaction_type?: string;
    created_at?: string;
    updated_at?: string;
}

interface FeaturedPropertiesProps {
    title?: string;
    subtitle?: string;
    limit?: number;
    showViewAll?: boolean;
    className?: string;
}

const FeaturedProperties: React.FC<FeaturedPropertiesProps> = ({
    title = "Featured Properties",
    subtitle = "Discover our handpicked premium properties",
    limit = 6,
    showViewAll = true,
    className = ""
}) => {
    const [featuredProperties, setFeaturedProperties] = useState<Property[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchFeaturedProperties = async () => {
            try {
                setLoading(true);
                // Use the get-all-properties API which returns properties directly
                const response = await fetch('/api/get-all-properties');

                if (!response.ok) {
                    throw new Error('Failed to fetch properties');
                }

                const properties = await response.json();

                // Filter and sort properties as "featured"
                const validProperties = properties
                    .filter((property: Property) => property && property.id) // Filter out invalid entries
                    .sort((a: Property, b: Property) => {
                        const dateA = new Date(a.created_at || a.updated_at || 0).getTime();
                        const dateB = new Date(b.created_at || b.updated_at || 0).getTime();
                        return dateB - dateA;
                    })
                    .slice(0, limit);

                setFeaturedProperties(validProperties);
                console.log(`Fetched ${validProperties.length} featured properties`);
            } catch (err) {
                console.error('Error fetching featured properties:', err);
                setError('Failed to load featured properties');
            } finally {
                setLoading(false);
            }
        };

        fetchFeaturedProperties();
    }, [limit]);

    const stripHtml = (html: string): string => {
        if (!html) return '';
        return html.replace(/<[^>]+>/g, '');
    };

    const formatPrice = (price: number): string => {
        if (price >= 10000000) {
            return `Rs. ${(price / 10000000).toFixed(1)}Cr`;
        } else if (price >= 100000) {
            return `Rs. ${(price / 100000).toFixed(1)}L`;
        }
        return `Rs. ${price.toLocaleString()}`;
    };

    if (loading) {
        return (
            <section className={`py-12 bg-gradient-to-br from-gray-50 to-gray-100 ${className}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <div className="animate-pulse">
                            <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
                            <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {Array.from({ length: limit }).map((_, index) => (
                            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
                                <div className="h-64 bg-gray-200"></div>
                                <div className="p-6 space-y-4">
                                    <div className="h-4 bg-gray-200 rounded"></div>
                                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className={`py-12 bg-gradient-to-br from-gray-50 to-gray-100 ${className}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="text-red-500 text-lg">{error}</div>
                </div>
            </section>
        );
    }

    if (featuredProperties.length === 0) {
        return (
            <section className={`py-12 bg-gradient-to-br from-gray-50 to-gray-100 ${className}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="text-gray-500 text-lg">No featured properties available</div>
                </div>
            </section>
        );
    }

    return (
        <section className={`py-16 bg-gradient-to-br from-gray-50 via-white to-gray-100 ${className}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center mb-6">
                        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-3 rounded-full shadow-lg">
                            <FaCrown className="h-8 w-8 text-white" />
                        </div>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                            {title}
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        {subtitle}
                    </p>
                    <div className="mt-6 h-1 w-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto"></div>
                </div>

                {/* Properties Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredProperties.map((property, index) => (
                        <div
                            key={property.id}
                            className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
                        >
                            {/* Featured Badge */}
                            <div className="absolute top-4 left-4 z-20">
                                <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-lg">
                                    <FaFire className="h-3 w-3" />
                                    Featured
                                </div>
                            </div>

                            {/* Bookmark Button */}
                            <div className="absolute top-4 right-4 z-20">
                                <BookmarkButton property={property} size="sm" />
                            </div>

                            {/* Property Image */}
                            <Link href={`/properties/${property.slug}`}>
                                <div className="relative h-64 overflow-hidden">
                                    {property.images && property.images.length > 0 ? (
                                        <>
                                            <img
                                                src={property.images[0]}
                                                alt={property.title}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        </>
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                                            <div className="text-center text-gray-400">
                                                <div className="text-4xl mb-2">🏠</div>
                                                <p className="text-sm">No Image Available</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </Link>

                            {/* Property Details */}
                            <div className="p-6">
                                <Link href={`/properties/${property.slug}`} className="block group-hover:text-blue-600 transition-colors duration-300">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 leading-tight">
                                        {property.title}
                                    </h3>
                                </Link>

                                <p className="text-gray-600 mb-4 line-clamp-2 text-sm leading-relaxed">
                                    {stripHtml(property.description)}
                                </p>

                                {/* Property Stats */}
                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center text-green-600 font-bold text-lg">
                                            <FaDollarSign className="mr-2" />
                                            {formatPrice(property.price)}
                                        </div>
                                        {property.area && (
                                            <div className="flex items-center text-gray-500 text-sm bg-gray-100 px-2 py-1 rounded-full">
                                                <FaRulerCombined className="mr-1" />
                                                {property.area} sq ft
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-center text-gray-600 text-sm">
                                        <FaMapMarkerAlt className="text-red-500 mr-2 flex-shrink-0" />
                                        <span className="truncate">{property.location}</span>
                                    </div>
                                </div>

                                {/* Property Tags */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {property.transaction_type && (
                                        <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs font-medium">
                                            {property.transaction_type}
                                        </span>
                                    )}
                                    {property.property_type && (
                                        <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded-full text-xs font-medium">
                                            {property.property_type}
                                        </span>
                                    )}
                                    {property.category && (
                                        <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs font-medium">
                                            {property.category}
                                        </span>
                                    )}
                                </div>

                                {/* Call to Action */}
                                <Link
                                    href={`/properties/${property.slug}`}
                                    className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transform transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg"
                                >
                                    View Details
                                </Link>
                            </div>

                            {/* Hover Effect Overlay */}
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-200 rounded-2xl transition-all duration-300 pointer-events-none"></div>
                        </div>
                    ))}
                </div>

                {/* View All Button */}
                {showViewAll && (
                    <div className="text-center mt-12">
                        <Link
                            href="/find-properties"
                            className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transform transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                        >
                            <FaStar className="h-5 w-5" />
                            View All Properties
                            <FaStar className="h-5 w-5" />
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};

export default FeaturedProperties;
