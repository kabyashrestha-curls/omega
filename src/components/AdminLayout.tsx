"use client";

import { useAdmin } from '@/context/AdminContext';
import { useRouter } from 'next/navigation';
import { useEffect, ReactNode } from 'react';
import Link from 'next/link';
import {
    FiUsers,
    FiSettings,
    FiFileText,
    FiHome,
    FiShield,
    FiActivity,
    FiLogOut,
    FiMenu,
    FiX
} from 'react-icons/fi';
import { useState } from 'react';

interface AdminLayoutProps {
    children: ReactNode;
    title?: string;
}

const AdminLayout = ({ children, title = "Super Admin Dashboard" }: AdminLayoutProps) => {
    const { adminUser, isLoading, logout } = useAdmin();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !adminUser) {
            router.push('/login');
        }
    }, [adminUser, isLoading, router]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-900">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (!adminUser) {
        return null;
    }

    const navigationItems = [
        { name: 'Dashboard', href: '/dashboard/super-admin', icon: FiHome },
        { name: 'Users', href: '/dashboard/super-admin/users', icon: FiUsers },
        { name: 'Content', href: '/dashboard/super-admin/content', icon: FiFileText },
        { name: 'Settings', href: '/dashboard/super-admin/settings', icon: FiSettings },
        { name: 'Security', href: '/dashboard/super-admin/security', icon: FiShield },
        { name: 'Logs', href: '/dashboard/super-admin/logs', icon: FiActivity },
    ];

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Mobile sidebar backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                >
                    <div className="fixed inset-0 bg-gray-600 bg-opacity-75"></div>
                </div>
            )}

            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between h-16 px-4 bg-gray-800">
                    <h1 className="text-xl font-bold text-white">Super Admin</h1>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden text-gray-400 hover:text-white"
                    >
                        <FiX size={24} />
                    </button>
                </div>

                <nav className="mt-8">
                    <div className="px-4 mb-4">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                            Navigation
                        </p>
                    </div>

                    {navigationItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="flex items-center px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
                            onClick={() => setSidebarOpen(false)}
                        >
                            <item.icon className="mr-3 h-5 w-5" />
                            {item.name}
                        </Link>
                    ))}
                </nav>

                {/* User info and logout */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-800">
                    <div className="flex items-center justify-between">
                        <div className="text-sm">
                            <p className="text-white font-medium">{adminUser.user_name}</p>
                            <p className="text-gray-400">{adminUser.role_name}</p>
                        </div>
                        <button
                            onClick={logout}
                            className="text-gray-400 hover:text-white"
                            title="Logout"
                        >
                            <FiLogOut size={20} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="lg:pl-64">
                {/* Top bar */}
                <div className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 bg-white border-b border-gray-200 lg:px-6">
                    <div className="flex items-center">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden text-gray-600 hover:text-gray-900"
                        >
                            <FiMenu size={24} />
                        </button>
                        <h2 className="ml-4 text-xl font-semibold text-gray-900 lg:ml-0">
                            {title}
                        </h2>
                    </div>

                    <div className="flex items-center space-x-4">
                        <div className="text-right">
                            <p className="text-sm font-medium text-gray-900">{adminUser.user_name}</p>
                            <p className="text-xs text-gray-500">{adminUser.role_name}</p>
                        </div>
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-medium">
                                {adminUser.user_name.charAt(0).toUpperCase()}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Page content */}
                <main className="p-4 lg:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
