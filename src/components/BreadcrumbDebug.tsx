"use client";

import React from 'react';
import { usePathname } from 'next/navigation';

// Temporary debug component to check breadcrumb logic
const BreadcrumbDebug: React.FC = () => {
    const pathname = usePathname();

    const shouldShowBreadcrumbs = pathname &&
        pathname !== '/' &&
        !pathname.startsWith('/dashboard') &&
        !pathname.match(/^\/properties\/[^\/]+$/) &&
        !pathname.match(/^\/lists\/[^\/]+$/) &&
        !pathname.match(/^\/activities\/[^\/]+$/) &&
        !pathname.match(/^\/activation\/[^\/]+$/);

    // More detailed checks
    const isHome = pathname === '/';
    const isDashboard = pathname?.startsWith('/dashboard');
    const isPropertyDetail = pathname?.match(/^\/properties\/[^\/]+$/);
    const isListDetail = pathname?.match(/^\/lists\/[^\/]+$/);
    const isActivityDetail = pathname?.match(/^\/activities\/[^\/]+$/);
    const isActivationDetail = pathname?.match(/^\/activation\/[^\/]+$/);

    return (
        <div style={{
            position: 'fixed',
            top: '10px',
            right: '10px',
            background: 'yellow',
            padding: '10px',
            border: '1px solid black',
            fontSize: '12px',
            zIndex: 9999,
            maxWidth: '400px'
        }}>
            <strong>Breadcrumb Debug:</strong><br />
            <strong>Current Path:</strong> "{pathname || 'null'}"<br />
            <strong>Pathname Type:</strong> {typeof pathname}<br />
            <strong>Pathname Length:</strong> {pathname?.length || 0}<br />
            <strong>Should Show General Breadcrumbs:</strong> {shouldShowBreadcrumbs ? '✅ YES' : '❌ NO'}<br />
            <hr />
            <strong>Detailed Conditions:</strong><br />
            - pathname exists: {pathname ? '✅' : '❌'}<br />
            - Is Home (/): {isHome ? '✅' : '❌'}<br />
            - Is Dashboard: {isDashboard ? '✅' : '❌'}<br />
            - Is Property Detail: {isPropertyDetail ? '✅' : '❌'}<br />
            - Is List Detail: {isListDetail ? '✅' : '❌'}<br />
            - Is Activity Detail: {isActivityDetail ? '✅' : '❌'}<br />
            - Is Activation Detail: {isActivationDetail ? '✅' : '❌'}<br />
            <hr />
            <strong>Expected on /find-properties:</strong><br />
            Should show: {pathname === '/find-properties' ? '✅ YES' : '❌ NO'}<br />
        </div>
    );
};

export default BreadcrumbDebug;
