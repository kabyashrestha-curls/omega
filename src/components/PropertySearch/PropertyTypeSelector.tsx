import React from 'react';
import { BuildingOffice2Icon, HomeIcon, GlobeAmericasIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';

const propertyTypes = [
    {
        id: 'residential',
        name: 'Residential',
        description: 'Find your perfect home',
        icon: HomeIcon,
    },
    {
        id: 'office',
        name: 'Office',
        description: 'Commercial spaces for your business',
        icon: BuildingOffice2Icon,
    },
    {
        id: 'land',
        name: 'Land',
        description: 'Plots and land for development',
        icon: GlobeAmericasIcon,
    },
];

const PropertyTypeSelector = () => {
    const router = useRouter();

    const handleTypeSelect = (typeId: string) => {
        router.push(`/search?type=${typeId}`);
    };

    return (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                    Find Your Perfect Property
                </h2>
                <p className="mt-4 text-lg leading-8 text-gray-600">
                    Choose a property type to start your search
                </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {propertyTypes.map((type) => (
                    <div
                        key={type.id}
                        className="relative group bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                        onClick={() => handleTypeSelect(type.id)}
                    >
                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gradient-to-r from-slate-400 to-slate-500 text-white group-hover:from-slate-500 group-hover:to-slate-600">
                            <type.icon className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <div className="mt-4">
                            <h3 className="text-lg font-medium text-gray-900">
                                {type.name}
                            </h3>
                            <p className="mt-2 text-sm text-gray-500">
                                {type.description}
                            </p>
                        </div>
                        <div className="absolute inset-0 rounded-lg ring-1 ring-inset ring-gray-900/10 group-hover:ring-gray-900/20" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PropertyTypeSelector;
