"use client";
import React from 'react';
import {
    FiNavigation,
    FiCheck,
    FiUsers,
    FiHome,
    FiSettings,
    FiStar,
    FiTrendingUp
} from 'react-icons/fi';

export function NavigationShowcase() {
    const improvements = [
        {
            component: "Main Navigation (Nav.tsx)",
            icon: <FiNavigation className="w-6 h-6" />,
            enhancements: [
                "Modern gradient design with blue-to-red theme",
                "Structured dropdown menus with hover animations",
                "Enhanced mobile navigation with smooth transitions",
                "Improved search functionality with better UX",
                "Active link highlighting and visual feedback",
                "Responsive design for all screen sizes"
            ],
            status: "Complete"
        },
        {
            component: "User Dashboard Sidebar (UserSidebar.tsx)",
            icon: <FiUsers className="w-6 h-6" />,
            enhancements: [
                "Sectioned navigation with logical grouping",
                "Enhanced user profile display with coins",
                "Quick action buttons for common tasks",
                "Loading states and smooth animations",
                "Active route detection and highlighting",
                "Professional gradient styling"
            ],
            status: "Complete"
        },
        {
            component: "Super Admin Layout (AdminLayout.tsx)",
            icon: <FiSettings className="w-6 h-6" />,
            enhancements: [
                "Organized navigation sections by function",
                "Quick action buttons for admin tasks",
                "Enhanced admin profile section",
                "Modern gradient sidebar design",
                "Improved loading states and animations",
                "Better responsive mobile experience"
            ],
            status: "Complete"
        },
        {
            component: "Footer Component (footer.tsx)",
            icon: <FiHome className="w-6 h-6" />,
            enhancements: [
                "Comprehensive footer with organized sections",
                "Social media integration with hover effects",
                "Contact information display",
                "Scroll-to-top button functionality",
                "Modern gradient design consistency",
                "Responsive layout for all devices"
            ],
            status: "Complete"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center mb-6">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-red-600 rounded-full flex items-center justify-center shadow-lg">
                            <FiTrendingUp className="w-8 h-8 text-white" />
                        </div>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Navigation System
                        <span className="bg-gradient-to-r from-blue-600 to-red-600 bg-clip-text text-transparent">
                            {" "}Enhanced
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Comprehensive improvements to all navigation components across the entire application,
                        featuring modern design, enhanced UX, and consistent styling patterns.
                    </p>
                </div>

                {/* Enhancement Cards */}
                <div className="grid gap-8 md:grid-cols-2">
                    {improvements.map((improvement, index) => (
                        <div key={index} className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                            <div className="p-6 border-b border-gray-100">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-red-600 rounded-lg flex items-center justify-center shadow-lg">
                                            {improvement.icon}
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900">
                                                {improvement.component}
                                            </h3>
                                            <div className="flex items-center space-x-2 mt-1">
                                                <FiCheck className="w-4 h-4 text-green-600" />
                                                <span className="text-sm font-medium text-green-600">
                                                    {improvement.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <FiStar className="w-6 h-6 text-yellow-500" />
                                </div>
                            </div>

                            <div className="p-6">
                                <h4 className="text-lg font-semibold text-gray-800 mb-4">Key Enhancements:</h4>
                                <ul className="space-y-3">
                                    {improvement.enhancements.map((enhancement, enhancementIndex) => (
                                        <li key={enhancementIndex} className="flex items-start space-x-3">
                                            <FiCheck className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                                            <span className="text-gray-700 leading-relaxed">{enhancement}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary Stats */}
                <div className="mt-12 bg-gradient-to-r from-blue-600 to-red-600 rounded-2xl shadow-xl text-white p-8">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold mb-4">Enhancement Summary</h2>
                        <p className="text-blue-100 text-lg">
                            Complete navigation system overhaul with modern design and enhanced functionality
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
                        <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                            <div className="text-3xl font-bold">4</div>
                            <div className="text-blue-100 mt-2">Components Enhanced</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                            <div className="text-3xl font-bold">20+</div>
                            <div className="text-blue-100 mt-2">Features Improved</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                            <div className="text-3xl font-bold">100%</div>
                            <div className="text-blue-100 mt-2">Mobile Responsive</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                            <div className="text-3xl font-bold">✨</div>
                            <div className="text-blue-100 mt-2">Modern Design</div>
                        </div>
                    </div>
                </div>

                {/* Features Highlight */}
                <div className="mt-12 bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                        Universal Improvements Applied
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <FiNavigation className="w-6 h-6 text-blue-600" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Consistent Design</h3>
                            <p className="text-gray-600 text-sm">
                                Unified gradient theme and styling patterns across all components
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <FiCheck className="w-6 h-6 text-green-600" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Enhanced UX</h3>
                            <p className="text-gray-600 text-sm">
                                Smooth animations, hover effects, and intuitive user interactions
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <FiSettings className="w-6 h-6 text-purple-600" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Better Organization</h3>
                            <p className="text-gray-600 text-sm">
                                Logical grouping and structured navigation for improved usability
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
