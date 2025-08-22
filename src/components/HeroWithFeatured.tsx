"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import FeaturedProperties from './FeaturedProperties';
import { FaSearch, FaHome, FaStar, FaArrowRight } from 'react-icons/fa';

interface HeroWithFeaturedProps {
    className?: string;
}

interface Stats {
    totalProperties: number;
    totalUsers: number;
    totalProfessionals: number;
}

const HeroWithFeatured: React.FC<HeroWithFeaturedProps> = ({ className = "" }) => {
    const [stats, setStats] = useState<Stats>({
        totalProperties: 0,
        totalUsers: 0,
        totalProfessionals: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Fetch properties count
                const propertiesResponse = await fetch('/api/get-all-properties');
                const propertiesData = await propertiesResponse.json();

                // Fetch professionals count  
                const professionalsResponse = await fetch('/api/get-all-professionals');
                const professionalsData = await professionalsResponse.json();

                setStats({
                    totalProperties: propertiesData?.length || 0,
                    totalUsers: Math.floor((propertiesData?.length || 0) * 1.5), // Estimate based on properties
                    totalProfessionals: professionalsData?.length || 0
                });

                console.log(`Stats loaded: ${propertiesData?.length || 0} properties, ${professionalsData?.length || 0} professionals`);
            } catch (error) {
                console.error('Error fetching stats:', error);
                // Keep default values on error
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);
    return (
        <div className={`bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 ${className}`}>
            {/* Hero Section */}
            <section className="relative py-20 lg:py-32 overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 to-indigo-900/80"></div>
                </div>

                {/* Animated Background Elements */}
                <div className="absolute top-10 left-10 w-20 h-20 bg-blue-400/20 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute top-32 right-20 w-32 h-32 bg-purple-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
                <div className="absolute bottom-20 left-32 w-24 h-24 bg-indigo-400/20 rounded-full blur-xl animate-pulse delay-500"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    {/* Hero Content */}
                    <div className="mb-16">
                        <div className="flex items-center justify-center mb-6">
                            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-4 rounded-full shadow-2xl animate-bounce">
                                <FaHome className="h-8 w-8 text-white" />
                            </div>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                            Find Your
                            <span className="block bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent animate-pulse">
                                Dream Home
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                            Discover premium properties, connect with trusted professionals, and make your real estate dreams come true
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                            <Link
                                href="/find-properties"
                                className="group inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transform transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
                            >
                                <FaSearch className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                                Explore Properties
                                <FaArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                            </Link>

                            <Link
                                href="/add-property"
                                className="group inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm text-white border-2 border-white/20 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transform transition-all duration-300 hover:scale-105 shadow-xl"
                            >
                                <FaStar className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                                List Property
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                                <div className="text-3xl font-bold text-yellow-400 mb-2">
                                    {loading ? '...' : `${stats.totalProperties}+`}
                                </div>
                                <div className="text-gray-300">Properties Listed</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                                <div className="text-3xl font-bold text-yellow-400 mb-2">
                                    {loading ? '...' : `${stats.totalUsers}+`}
                                </div>
                                <div className="text-gray-300">Happy Customers</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                                <div className="text-3xl font-bold text-yellow-400 mb-2">
                                    {loading ? '...' : `${stats.totalProfessionals}+`}
                                </div>
                                <div className="text-gray-300">Expert Agents</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Properties Section */}
            <div className="relative -mt-10">
                <FeaturedProperties
                    title="Premium Featured Properties"
                    subtitle="Handpicked luxury properties just for you"
                    limit={6}
                    className="bg-transparent"
                />
            </div>
        </div>
    );
};

export default HeroWithFeatured;
