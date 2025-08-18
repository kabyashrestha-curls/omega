"use client";

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { useAdmin } from '@/context/AdminContext';
import {
    FiUsers,
    FiFileText,
    FiShield,
    FiTrendingUp,
    FiActivity,
    FiAlertTriangle
} from 'react-icons/fi';

interface Analytics {
    overview: {
        totalUsers: number;
        activeUsers: number;
        bannedUsers: number;
        verifiedUsers: number;
        totalProperties: number;
        totalAdminActions: number;
        activeBans: number;
    };
    growth: {
        newUsers30d: number;
        newUsers7d: number;
        newProperties30d: number;
        newProperties7d: number;
        adminActions24h: number;
        adminActions7d: number;
    };
    trends: {
        registrations: Array<{ date: string; registrations: number }>;
    };
    topCreators: Array<{ name: string; email: string; property_count: number }>;
    recentActions: Array<{
        action: string;
        entity_type: string;
        admin_name: string;
        created_at: string;
    }>;
    systemHealth: {
        userVerificationRate: string;
        banRate: string;
    };
}

const SuperAdminDashboard = () => {
    const { adminUser, hasPermission } = useAdmin();
    const [analytics, setAnalytics] = useState<Analytics | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');
            const response = await fetch('/api/admin/analytics', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error('Failed to fetch analytics');
            }

            const data = await response.json();
            setAnalytics(data.analytics);
        } catch (error) {
            console.error('Error fetching analytics:', error);
            setError('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <AdminLayout title="Dashboard">
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                </div>
            </AdminLayout>
        );
    }

    if (error || !analytics) {
        return (
            <AdminLayout title="Dashboard">
                <div className="bg-red-50 border border-red-200 rounded-md p-4">
                    <div className="flex">
                        <FiAlertTriangle className="h-5 w-5 text-red-400" />
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-red-800">Error</h3>
                            <p className="mt-2 text-sm text-red-700">{error}</p>
                            <button
                                onClick={fetchAnalytics}
                                className="mt-2 text-sm font-medium text-red-600 hover:text-red-500"
                            >
                                Try again
                            </button>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        );
    }

    const stats = [
        {
            name: 'Total Users',
            value: analytics.overview.totalUsers.toLocaleString(),
            change: `+${analytics.growth.newUsers7d} this week`,
            icon: FiUsers,
            color: 'bg-blue-500',
        },
        {
            name: 'Active Users',
            value: analytics.overview.activeUsers.toLocaleString(),
            change: `${((analytics.overview.activeUsers / analytics.overview.totalUsers) * 100).toFixed(1)}% of total`,
            icon: FiUsers,
            color: 'bg-green-500',
        },
        {
            name: 'Total Properties',
            value: analytics.overview.totalProperties.toLocaleString(),
            change: `+${analytics.growth.newProperties7d} this week`,
            icon: FiFileText,
            color: 'bg-yellow-500',
        },
        {
            name: 'Admin Actions',
            value: analytics.growth.adminActions24h.toLocaleString(),
            change: 'Last 24 hours',
            icon: FiActivity,
            color: 'bg-purple-500',
        },
        {
            name: 'Banned Users',
            value: analytics.overview.bannedUsers.toLocaleString(),
            change: `${analytics.systemHealth.banRate}% of total`,
            icon: FiShield,
            color: 'bg-red-500',
        },
        {
            name: 'Verification Rate',
            value: `${analytics.systemHealth.userVerificationRate}%`,
            change: 'Email verified users',
            icon: FiTrendingUp,
            color: 'bg-indigo-500',
        },
    ];

    return (
        <AdminLayout title="Super Admin Dashboard">
            <div className="space-y-6">
                {/* Welcome message */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">
                        Welcome back, {adminUser?.user_name}!
                    </h1>
                    <p className="text-gray-600">
                        Here's what's happening with your platform today.
                    </p>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {stats.map((stat) => (
                        <div key={stat.name} className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center">
                                <div className={`flex-shrink-0 p-3 rounded-lg ${stat.color}`}>
                                    <stat.icon className="h-6 w-6 text-white" />
                                </div>
                                <div className="ml-4 flex-1">
                                    <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                    <p className="text-sm text-gray-500">{stat.change}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Charts and tables row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recent Actions */}
                    <div className="bg-white rounded-lg shadow">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900">Recent Admin Actions</h3>
                        </div>
                        <div className="p-6">
                            <div className="space-y-4">
                                {analytics.recentActions.slice(0, 5).map((action, index) => (
                                    <div key={index} className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">
                                                {action.action}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                by {action.admin_name} • {action.entity_type}
                                            </p>
                                        </div>
                                        <p className="text-xs text-gray-400">
                                            {new Date(action.created_at).toLocaleString()}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Top Content Creators */}
                    <div className="bg-white rounded-lg shadow">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900">Top Content Creators</h3>
                        </div>
                        <div className="p-6">
                            <div className="space-y-4">
                                {analytics.topCreators.slice(0, 5).map((creator, index) => (
                                    <div key={index} className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">
                                                {creator.name}
                                            </p>
                                            <p className="text-sm text-gray-500">{creator.email}</p>
                                        </div>
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                            {creator.property_count} properties
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Registration Trends */}
                <div className="bg-white rounded-lg shadow">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900">Registration Trends (Last 30 Days)</h3>
                    </div>
                    <div className="p-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {analytics.trends.registrations.slice(0, 8).map((trend, index) => (
                                <div key={index} className="text-center">
                                    <p className="text-2xl font-bold text-blue-600">{trend.registrations}</p>
                                    <p className="text-sm text-gray-500">
                                        {new Date(trend.date).toLocaleDateString()}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {hasPermission('users.read') && (
                            <a
                                href="/dashboard/super-admin/users"
                                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                <FiUsers className="h-6 w-6 text-blue-500 mr-3" />
                                <span className="text-sm font-medium text-gray-900">Manage Users</span>
                            </a>
                        )}
                        {hasPermission('content.read') && (
                            <a
                                href="/dashboard/super-admin/content"
                                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                <FiFileText className="h-6 w-6 text-green-500 mr-3" />
                                <span className="text-sm font-medium text-gray-900">Content Management</span>
                            </a>
                        )}
                        {hasPermission('system.read') && (
                            <a
                                href="/dashboard/super-admin/settings"
                                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                <FiShield className="h-6 w-6 text-yellow-500 mr-3" />
                                <span className="text-sm font-medium text-gray-900">System Settings</span>
                            </a>
                        )}
                        {hasPermission('logs.read') && (
                            <a
                                href="/dashboard/super-admin/logs"
                                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                <FiActivity className="h-6 w-6 text-purple-500 mr-3" />
                                <span className="text-sm font-medium text-gray-900">View Audit Logs</span>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default SuperAdminDashboard;
