'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { BuildingOffice2Icon, HomeIcon, GlobeAmericasIcon } from '@heroicons/react/24/outline';

const PropertySearchBanner = () => {
    const router = useRouter();

    return (
        <section className="relative bg-gradient-to-r from-slate-900 to-slate-700 py-20">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-grid-slate-800/20 bg-[size:20px_20px] [mask-image:linear-gradient(to_bottom,transparent,50%,white,transparent)]"></div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                        Find Your Dream Property
                    </h2>
                    <p className="mt-4 text-xl text-slate-300">
                        Tell us what you're looking for and let us guide you to your perfect property
                    </p>
                </div>

                <div className="mx-auto max-w-2xl">
                    <div className="space-y-4 text-center">
                        <p className="text-lg text-slate-300">I am looking for:</p>
                        <div className="grid grid-cols-1 gap-4">
                            <button
                                onClick={() => router.push('/property-search?type=residential')}
                                className="group relative overflow-hidden rounded-lg bg-white/10 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:shadow-lg"
                            >
                                <div className="flex items-center gap-4">
                                    <HomeIcon className="h-8 w-8 text-slate-300 group-hover:text-white" />
                                    <div className="text-left">
                                        <h3 className="text-lg font-semibold text-white">Residential Property</h3>
                                        <p className="text-sm text-slate-300">Find your perfect home</p>
                                    </div>
                                </div>
                            </button>

                            <button
                                onClick={() => router.push('/property-search?type=commercial')}
                                className="group relative overflow-hidden rounded-lg bg-white/10 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:shadow-lg"
                            >
                                <div className="flex items-center gap-4">
                                    <BuildingOffice2Icon className="h-8 w-8 text-slate-300 group-hover:text-white" />
                                    <div className="text-left">
                                        <h3 className="text-lg font-semibold text-white">Commercial Property</h3>
                                        <p className="text-sm text-slate-300">Perfect space for your business</p>
                                    </div>
                                </div>
                            </button>

                            <button
                                onClick={() => router.push('/property-search?type=land')}
                                className="group relative overflow-hidden rounded-lg bg-white/10 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:shadow-lg"
                            >
                                <div className="flex items-center gap-4">
                                    <GlobeAmericasIcon className="h-8 w-8 text-slate-300 group-hover:text-white" />
                                    <div className="text-left">
                                        <h3 className="text-lg font-semibold text-white">Land Property</h3>
                                        <p className="text-sm text-slate-300">Find the perfect plot</p>
                                    </div>
                                </div>
                            </button>
                        </div>

                        <p className="mt-8 text-sm text-slate-400">
                            Let us help you find exactly what you're looking for
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PropertySearchBanner;
