'use client';

import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { BuildingOffice2Icon, HomeIcon, GlobeAmericasIcon } from '@heroicons/react/24/outline';

const PropertySearchPage = () => {
    const router = useRouter();
        const searchParams = useSearchParams();
        const selectedType = searchParams?.get('type') ?? null;

    // If a type is selected, redirect to the correct form page
    React.useEffect(() => {
        if (selectedType === 'residential') router.push('/property-search/residential');
        if (selectedType === 'commercial') router.push('/property-search/commercial');
        if (selectedType === 'land') router.push('/property-search/land');
    }, [selectedType, router]);

    return (
        <section className="relative bg-gradient-to-r from-slate-900 to-slate-700 py-20 min-h-screen flex items-center justify-center">
            <div className="absolute inset-0 bg-grid-slate-800/20 bg-[size:20px_20px] [mask-image:linear-gradient(to_bottom,transparent,50%,white,transparent)]"></div>
            <div className="relative mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 w-full">
                <div className="bg-white/10 rounded-xl p-8 shadow-lg backdrop-blur-sm">
                    <div className="text-center mb-8">
                        <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                            What type of property are you looking for?
                        </h2>
                        <p className="mt-4 text-xl text-slate-300">
                            Select a property type to continue
                        </p>
                    </div>
                    <div className="flex flex-col gap-6 items-center">
                        <label className="text-lg font-medium text-white mb-2">I am looking for:</label>
                        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                            <button
                                type="button"
                                onClick={() => router.push('/property-search?type=residential')}
                                className="flex-1 flex items-center gap-3 justify-center rounded-lg bg-white/20 px-6 py-4 text-lg font-semibold text-white hover:bg-white/30 transition"
                            >
                                <HomeIcon className="h-7 w-7 text-slate-200" /> Residential
                            </button>
                            <button
                                type="button"
                                onClick={() => router.push('/property-search?type=commercial')}
                                className="flex-1 flex items-center gap-3 justify-center rounded-lg bg-white/20 px-6 py-4 text-lg font-semibold text-white hover:bg-white/30 transition"
                            >
                                <BuildingOffice2Icon className="h-7 w-7 text-slate-200" /> Commercial
                            </button>
                            <button
                                type="button"
                                onClick={() => router.push('/property-search?type=land')}
                                className="flex-1 flex items-center gap-3 justify-center rounded-lg bg-white/20 px-6 py-4 text-lg font-semibold text-white hover:bg-white/30 transition"
                            >
                                <GlobeAmericasIcon className="h-7 w-7 text-slate-200" /> Land
                            </button>
                        </div>
                        <p className="text-slate-200 mt-4 text-sm">We'll guide you to the perfect form for your needs!</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PropertySearchPage;
