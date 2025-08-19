"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import Breadcrumbs from './Breadcrumbs';
import ProfileBreadcrumbs from './ProfileBreadcrumbs';

const ConditionalBreadcrumbs: React.FC = () => {
    const pathname = usePathname();

    // Don't show breadcrumbs on dashboard pages (they have their own breadcrumbs)
    // Don't show breadcrumbs on home page
    if (
        !pathname ||
        pathname === '/' ||
        pathname.startsWith('/dashboard')
    ) {
        return null;
    }

    // Use specialized breadcrumb components for specific page types
    if (pathname.match(/^\/profiles\/.+$/)) {
        return <ProfileBreadcrumbs />;
    }

    // Don't show breadcrumbs on pages that have their own specific breadcrumb components
    if (
        pathname.match(/^\/properties\/[^\/]+$/) ||  // Property detail pages
        pathname.match(/^\/lists\/[^\/]+$/) ||      // List detail pages  
        pathname.match(/^\/activities\/[^\/]+$/) || // Activity detail pages
        pathname.match(/^\/activation\/[^\/]+$/) || // Activation detail pages
        pathname.match(/^\/projects\/[^\/]+$/) ||   // Project detail pages
        pathname.match(/^\/blog\/posts\/[^\/]+$/)   // Blog post detail pages
    ) {
        return null;
    }

    return <Breadcrumbs />;
};

export default ConditionalBreadcrumbs;
