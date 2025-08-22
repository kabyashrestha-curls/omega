"use client";

import React from 'react';
import Link from 'next/link';
import { FaPlus, FaUser, FaEye } from 'react-icons/fa';

const IconsBelowHeader = () => {
    return (
        <section className="py-16 bg-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Card 1 - Add Property */}
                    <Link href="/add-property" className="group">
                        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-8 text-center border border-gray-200 hover:border-lime-200 transform hover:-translate-y-1">
                            <div className="bg-lime-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-lime-200 transition-colors duration-300">
                                <FaPlus className="h-8 w-8 text-lime-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-lime-600 transition-colors">
                                Add Property
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                List your property for free and connect with potential buyers or tenants in your area.
                            </p>
                        </div>
                    </Link>

                    {/* Card 2 - Create Profile */}
                    <Link href="/register" className="group">
                        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-8 text-center border border-gray-200 hover:border-lime-200 transform hover:-translate-y-1">
                            <div className="bg-lime-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-lime-200 transition-colors duration-300">
                                <FaUser className="h-8 w-8 text-lime-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-lime-600 transition-colors">
                                Create Profile
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Build your professional profile and showcase your expertise to attract more clients.
                            </p>
                        </div>
                    </Link>

                    {/* Card 3 - Get Visibility */}
                    <Link href="/profiles" className="group">
                        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-8 text-center border border-gray-200 hover:border-lime-200 transform hover:-translate-y-1">
                            <div className="bg-lime-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-lime-200 transition-colors duration-300">
                                <FaEye className="h-8 w-8 text-lime-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-lime-600 transition-colors">
                                Get Visibility
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Browse trusted real estate professionals and find experts to help with your property needs.
                            </p>
                        </div>
                    </Link>

                </div>
            </div>
        </section>
    );
};

export default IconsBelowHeader;
