"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import BookmarkButton from './BookmarkButton';
import { FaMapMarkerAlt, FaDollarSign, FaStar, FaEye } from 'react-icons/fa';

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

interface FeaturedPropertiesCompactProps {
    title?: string;
    limit?: number;
    className?: string;
}

const FeaturedPropertiesCompact: React.FC<FeaturedPropertiesCompactProps> = ({
    title = "Featured Properties",
    limit = 4,
    className = ""
}) => {
    const [featuredProperties, setFeaturedProperties] = useState<Property[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeaturedProperties = async () => {
            try {
                // Use the get-all-properties API which returns properties directly
                const response = await fetch('/api/get-all-properties');
                const properties = await response.json();

                // Get latest properties as featured
                const latest = properties
                    .filter((property: Property) => property && property.id) // Filter out invalid entries
                    .sort((a: Property, b: Property) => {
                        const dateA = new Date(a.created_at || a.updated_at || 0).getTime();
                        const dateB = new Date(b.created_at || b.updated_at || 0).getTime();
                        return dateB - dateA;
                    })
                    .slice(0, limit);

                setFeaturedProperties(latest);
                console.log(`Fetched ${latest.length} compact featured properties`);
            } catch (error) {
                console.error('Error fetching featured properties:', error);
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
            <section className={`py-8 ${className}`}>
                <div className="max-w-6xl mx-auto px-4">
                    <div className="animate-pulse">
                        <div className="h-6 bg-gray-200 rounded w-48 mb-6"></div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {Array.from({ length: limit }).map((_, i) => (
                                <div key={i} className="bg-gray-200 rounded-lg h-80"></div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    if (featuredProperties.length === 0) return null;

    return (
        <section className={`py-8 bg-white ${className}`}>
            <div className="max-w-6xl mx-auto px-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-2 rounded-full">
                            <FaStar className="h-4 w-4 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
                    </div>
                    <Link
                        href="/featured-properties"
                        className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-2 group"
                    >
                        View All
                        <FaEye className="h-4 w-4 group-hover:scale-110 transition-transform" />
                    </Link>
                </div>

                {/* Properties Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {featuredProperties.map((property) => (
                        <div
                            key={property.id}
                            className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200"
                        >
                            {/* Property Image */}
                            <div className="relative h-48 overflow-hidden">
                                <Link href={`/properties/${property.slug}`}>
                                    {property.images && property.images.length > 0 ? (
                                        <img
                                            src={property.images[0]}
                                            alt={property.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                                            <div className="text-gray-400 text-center">
                                                <div className="text-3xl mb-1">🏠</div>
                                                <p className="text-xs">No Image</p>
                                            </div>
                                        </div>
                                    )}
                                </Link>

                                {/* Featured Badge */}
                                <div className="absolute top-2 left-2">
                                    <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
                                        Featured
                                    </span>
                                </div>

                                {/* Bookmark Button */}
                                <div className="absolute top-2 right-2">
                                    <BookmarkButton property={property} size="sm" />
                                </div>
                            </div>

                            {/* Property Details */}
                            <div className="p-4">
                                <Link href={`/properties/${property.slug}`} className="block group-hover:text-blue-600 transition-colors">
                                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 text-sm leading-tight">
                                        {property.title}
                                    </h3>
                                </Link>

                                <div className="space-y-2 mb-3">
                                    <div className="flex items-center text-green-600 font-bold text-sm">
                                        <FaDollarSign className="mr-1 h-3 w-3" />
                                        {formatPrice(property.price)}
                                    </div>

                                    <div className="flex items-center text-gray-500 text-xs">
                                        <FaMapMarkerAlt className="text-red-500 mr-1 h-3 w-3" />
                                        <span className="truncate">{property.location}</span>
                                    </div>
                                </div>

                                {/* Tags */}
                                <div className="flex gap-1 mb-3">
                                    {property.transaction_type && (
                                        <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">
                                            {property.transaction_type}
                                        </span>
                                    )}
                                </div>

                                {/* View Button */}
                                <Link
                                    href={`/properties/${property.slug}`}
                                    className="block w-full bg-blue-600 text-white text-center py-2 px-3 rounded text-sm font-medium hover:bg-blue-700 transition-colors"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedPropertiesCompact;
