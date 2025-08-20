"use client";

import { useAdmin } from '@/context/AdminContext';
import { useRouter, usePathname } from 'next/navigation';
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
    FiX,
    FiBarChart3,
    FiDatabase,
    FiMail,
    FiBell,
    FiUser,
    FiKey,
    FiMonitor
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
    const pathname = usePathname();

    useEffect(() => {
        if (!isLoading && !adminUser) {
            router.push('/login');
        }
    }, [adminUser, isLoading, router]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
                <div className="flex flex-col items-center space-y-4">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
                    <p className="text-white text-lg font-medium">Loading Admin Panel...</p>
                </div>
            </div>
        );
    }

    if (!adminUser) {
        return null;
    }

    const navigationSections = [
        {
            title: "Overview",
            items: [
                { name: 'Dashboard', href: '/dashboard/super-admin', icon: FiHome, description: 'Main overview' },
                { name: 'Analytics', href: '/dashboard/super-admin/analytics', icon: FiBarChart3, description: 'System metrics' },
            ]
        },
        {
            title: "Management",
            items: [
                { name: 'Users', href: '/dashboard/super-admin/users', icon: FiUsers, description: 'User management' },
                { name: 'Content', href: '/dashboard/super-admin/content', icon: FiFileText, description: 'Content management' },
                { name: 'Database', href: '/dashboard/super-admin/database', icon: FiDatabase, description: 'Data management' },
            ]
        },
        {
            title: "Communication",
            items: [
                { name: 'Messages', href: '/dashboard/super-admin/messages', icon: FiMail, description: 'User messages' },
                { name: 'Notifications', href: '/dashboard/super-admin/notifications', icon: FiBell, description: 'System notifications' },
            ]
        },
        {
            title: "System",
            items: [
                { name: 'Security', href: '/dashboard/super-admin/security', icon: FiShield, description: 'Security settings' },
                { name: 'Logs', href: '/dashboard/super-admin/logs', icon: FiActivity, description: 'System logs' },
                { name: 'Settings', href: '/dashboard/super-admin/settings', icon: FiSettings, description: 'System configuration' },
                { name: 'Monitoring', href: '/dashboard/super-admin/monitoring', icon: FiMonitor, description: 'System monitoring' },
            ]
        }
    ];

    const quickActions = [
        { name: 'User Management', href: '/dashboard/super-admin/users', color: 'bg-blue-600' },
        { name: 'System Logs', href: '/dashboard/super-admin/logs', color: 'bg-green-600' },
        { name: 'Security', href: '/dashboard/super-admin/security', color: 'bg-red-600' },
        { name: 'Settings', href: '/dashboard/super-admin/settings', color: 'bg-purple-600' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
            {/* Mobile sidebar backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                >
                    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm"></div>
                </div>
            )}

            {/* Enhanced Sidebar */}
            <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 shadow-2xl ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                {/* Header */}
                <div className="flex items-center justify-between h-20 px-6 bg-gradient-to-r from-blue-600 to-red-600 shadow-lg">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-md">
                            <FiShield className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-white">Super Admin</h1>
                            <p className="text-xs text-blue-100">Control Panel</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden text-white hover:text-blue-200 p-2 rounded-lg hover:bg-white/10 transition-all duration-200"
                    >
                        <FiX size={24} />
                    </button>
                </div>

                {/* Admin Profile Section */}
                <div className="px-6 py-6 border-b border-slate-700">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-red-500 rounded-full flex items-center justify-center shadow-lg">
                            <FiUser className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <h3 className="text-white font-semibold truncate">{adminUser.user_name}</h3>
                            <p className="text-blue-300 text-sm truncate">{adminUser.role_name}</p>
                            <div className="flex items-center mt-1">
                                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                                <span className="text-xs text-green-400">Active</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="px-6 py-4 border-b border-slate-700">
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                        Quick Actions
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                        {quickActions.map((action, index) => (
                            <Link
                                key={index}
                                href={action.href}
                                className={`${action.color} text-white text-xs font-medium py-2 px-3 rounded-lg hover:opacity-90 transition-all duration-200 text-center`}
                                onClick={() => setSidebarOpen(false)}
                            >
                                {action.name}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Navigation Sections */}
                <nav className="flex-1 overflow-y-auto py-4">
                    {navigationSections.map((section, sectionIndex) => (
                        <div key={sectionIndex} className="mb-6">
                            <div className="px-6 mb-3">
                                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    {section.title}
                                </h4>
                            </div>

                            <div className="space-y-1 px-3">
                                {section.items.map((item) => {
                                    const isActive = pathname === item.href;
                                    return (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className={`flex items-center px-3 py-3 mx-1 rounded-lg transition-all duration-200 group ${isActive
                                                    ? 'bg-gradient-to-r from-blue-600 to-red-600 text-white shadow-lg'
                                                    : 'text-gray-300 hover:bg-slate-700 hover:text-white'
                                                }`}
                                            onClick={() => setSidebarOpen(false)}
                                        >
                                            <item.icon className={`mr-3 h-5 w-5 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'
                                                }`} />
                                            <div className="flex-1">
                                                <span className="font-medium">{item.name}</span>
                                                <p className={`text-xs mt-0.5 ${isActive ? 'text-blue-100' : 'text-gray-500 group-hover:text-gray-300'
                                                    }`}>
                                                    {item.description}
                                                </p>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </nav>

                {/* Enhanced User info and logout */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-slate-800 border-t border-slate-700">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-red-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-sm font-medium">
                                    {adminUser.user_name.charAt(0).toUpperCase()}
                                </span>
                            </div>
                            <div className="text-sm">
                                <p className="text-white font-medium truncate max-w-[120px]">{adminUser.user_name}</p>
                                <p className="text-gray-400 truncate max-w-[120px]">{adminUser.role_name}</p>
                            </div>
                        </div>
                        <button
                            onClick={logout}
                            className="text-gray-400 hover:text-white hover:bg-red-600 p-2 rounded-lg transition-all duration-200"
                            title="Logout"
                        >
                            <FiLogOut size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="lg:pl-72">
                {/* Enhanced Top bar */}
                <div className="sticky top-0 z-10 flex items-center justify-between h-20 px-6 bg-white/80 backdrop-blur-sm border-b border-gray-200 shadow-sm">
                    <div className="flex items-center">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden text-gray-600 hover:text-gray-900 hover:bg-gray-100 p-2 rounded-lg transition-all duration-200"
                        >
                            <FiMenu size={24} />
                        </button>
                        <div className="ml-4 lg:ml-0">
                            <h2 className="text-2xl font-bold text-gray-900">
                                {title}
                            </h2>
                            <p className="text-sm text-gray-600 mt-1">
                                Welcome back, {adminUser.user_name}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <div className="hidden md:flex items-center space-x-4">
                            <button className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 p-2 rounded-lg transition-all duration-200">
                                <FiBell size={20} />
                            </button>
                            <button className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 p-2 rounded-lg transition-all duration-200">
                                <FiSettings size={20} />
                            </button>
                        </div>

                        <div className="text-right">
                            <p className="text-sm font-semibold text-gray-900">{adminUser.user_name}</p>
                            <p className="text-xs text-gray-500">{adminUser.role_name}</p>
                        </div>
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-red-500 rounded-full flex items-center justify-center shadow-lg">
                            <span className="text-white text-sm font-medium">
                                {adminUser.user_name.charAt(0).toUpperCase()}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Page content */}
                <main className="p-6 lg:p-8">
                    <div className="max-w-full">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
