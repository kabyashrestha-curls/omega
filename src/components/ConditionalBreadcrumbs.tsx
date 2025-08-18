"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import Breadcrumbs from './Breadcrumbs';

const ConditionalBreadcrumbs: React.FC = () => {
    const pathname = usePathname();

    // Don't show breadcrumbs on dashboard pages (they have their own breadcrumbs)
    // Don't show breadcrumbs on home page
    // Don't show breadcrumbs on pages that have their own specific breadcrumb components
    if (
        !pathname ||
        pathname === '/' ||
        pathname.startsWith('/dashboard') ||
        pathname.match(/^\/properties\/[^\/]+$/) ||  // Property detail pages
        pathname.match(/^\/lists\/[^\/]+$/) ||      // List detail pages  
        pathname.match(/^\/activities\/[^\/]+$/) || // Activity detail pages
        pathname.match(/^\/activation\/[^\/]+$/)    // Activation detail pages
    ) {
        return null;
    }

    return <Breadcrumbs />;
};

export default ConditionalBreadcrumbs;
