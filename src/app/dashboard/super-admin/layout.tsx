"use client";

import { AdminProvider } from '@/context/AdminContext';
import { ReactNode } from 'react';

export default function SuperAdminLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <AdminProvider>
            {children}
        </AdminProvider>
    );
}
