"use client";

import React from 'react';
import FeaturedProperties from '@/components/FeaturedProperties';

export default function FeaturedPropertiesPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <FeaturedProperties
                title="All Featured Properties"
                subtitle="Browse our complete collection of premium featured properties"
                limit={12}
                showViewAll={false}
                className="py-8"
            />
        </div>
    );
}
