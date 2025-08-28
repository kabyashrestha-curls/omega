"use client"
import React from 'react';
import { BuildingOffice2Icon, HomeIcon, GlobeAmericasIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';

const propertyTypes = [
    {
        id: 'residential',
        name: 'Residential Property',
        description: 'Find houses, apartments, villas and more for your perfect home',
        icon: HomeIcon,
        details: [
            'Choose from various property types',
            'Specify number of stories',
            'Select preferred area and location',
            'Filter by amenities and features'
        ]
    },
    {
        id: 'commercial',
        name: 'Commercial Property',
        description: 'Discover office spaces, shops, and commercial buildings',
        icon: BuildingOffice2Icon,
        details: [
            'Full buildings or individual units',
            'Flexible space requirements',
            'Prime business locations',
            'Custom commercial specifications'
        ]
    },
    {
        id: 'land',
        name: 'Land Property',
        description: 'Search for plots, agricultural land, and development sites',
        icon: GlobeAmericasIcon,
        details: [
            'Specify land area requirements',
            'Choose location and accessibility',
            'Select land use type',
            'Filter by development status'
        ]
    },
];

export default function PropertyTypeSelectionPage() {
    const router = useRouter();

    const handleTypeSelect = (typeId: string) => {
        router.push(`/search?type=${typeId}`);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
                        What type of property are you looking for?
                    </h1>
                    <p className="mt-4 text-xl text-gray-600">
                        Select a property type to begin your search journey
                    </p>
                </div>

                {/* Property Type Cards */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {propertyTypes.map((type) => (
                        <div
                            key={type.id}
                            onClick={() => handleTypeSelect(type.id)}
                            className="relative group cursor-pointer"
                        >
                            <div className="relative bg-white p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl border border-gray-100 hover:border-slate-300">
                                <div className="flex items-center justify-center h-16 w-16 rounded-xl bg-gradient-to-r from-slate-400 to-slate-500 text-white group-hover:scale-110 transition-transform duration-300">
                                    <type.icon className="h-8 w-8" aria-hidden="true" />
                                </div>
                                <div className="mt-6">
                                    <h3 className="text-2xl font-semibold text-gray-900 group-hover:text-slate-700">
                                        {type.name}
                                    </h3>
                                    <p className="mt-4 text-gray-500">
                                        {type.description}
                                    </p>
                                    <div className="mt-6 space-y-2">
                                        {type.details.map((detail, index) => (
                                            <div key={index} className="flex items-center text-sm text-gray-600">
                                                <span className="mr-2">•</span>
                                                {detail}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="absolute bottom-4 right-6 text-slate-400 group-hover:text-slate-600 group-hover:transform group-hover:translate-x-2 transition-all duration-300">
                                    →
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
