"use client";

import React, { useState } from 'react';
import { useCookieConsent } from '@/context/CookieContext';
import { getCookieCategoryDescription } from '../utils/cookies';
import { FaCookie, FaTimes, FaCog, FaCheckCircle, FaChartBar, FaBullhorn, FaUser } from 'react-icons/fa';

const CookieBanner: React.FC = () => {
    const { showBanner, consent, acceptAll, acceptNecessary, updateConsent, hideBanner } = useCookieConsent();
    const [showSettings, setShowSettings] = useState(false);
    const [tempConsent, setTempConsent] = useState(consent);

    if (!showBanner) return null;

    const handleToggleCategory = (category: 'analytics' | 'marketing' | 'preferences') => {
        setTempConsent(prev => ({
            ...prev,
            [category]: !prev[category]
        }));
    };

    const handleSaveSettings = () => {
        updateConsent(tempConsent);
        setShowSettings(false);
    };

    const handleAcceptAll = () => {
        acceptAll();
        setShowSettings(false);
    };

    const handleAcceptNecessary = () => {
        acceptNecessary();
        setShowSettings(false);
    };

    const getCategoryIcon = (category: string) => {
        switch (category) {
            case 'necessary':
                return <FaCheckCircle className="h-5 w-5 text-green-500" />;
            case 'analytics':
                return <FaChartBar className="h-5 w-5 text-blue-500" />;
            case 'marketing':
                return <FaBullhorn className="h-5 w-5 text-purple-500" />;
            case 'preferences':
                return <FaUser className="h-5 w-5 text-orange-500" />;
            default:
                return <FaCookie className="h-5 w-5 text-gray-500" />;
        }
    };

    if (showSettings) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-gray-200">
                        <div className="flex items-center gap-3">
                            <FaCog className="h-6 w-6 text-blue-600" />
                            <h2 className="text-xl font-semibold text-gray-900">Cookie Settings</h2>
                        </div>
                        <button
                            onClick={() => setShowSettings(false)}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <FaTimes className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                        <p className="text-gray-600 mb-6">
                            We use cookies to enhance your browsing experience, provide personalized content,
                            and analyze our traffic. Choose which cookies you'd like to allow.
                        </p>

                        {/* Cookie Categories */}
                        <div className="space-y-4 mb-6">
                            {/* Necessary Cookies */}
                            <div className="border border-gray-200 rounded-lg p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-3">
                                        {getCategoryIcon('necessary')}
                                        <h3 className="font-semibold text-gray-900">Necessary Cookies</h3>
                                    </div>
                                    <div className="flex items-center">
                                        <span className="text-sm text-green-600 font-medium">Always Active</span>
                                        <div className="ml-3 w-12 h-6 bg-green-500 rounded-full relative">
                                            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600">
                                    {getCookieCategoryDescription('necessary')}
                                </p>
                            </div>

                            {/* Analytics Cookies */}
                            <div className="border border-gray-200 rounded-lg p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-3">
                                        {getCategoryIcon('analytics')}
                                        <h3 className="font-semibold text-gray-900">Analytics Cookies</h3>
                                    </div>
                                    <button
                                        onClick={() => handleToggleCategory('analytics')}
                                        className={`w-12 h-6 rounded-full relative transition-colors ${tempConsent.analytics ? 'bg-blue-500' : 'bg-gray-300'
                                            }`}
                                    >
                                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${tempConsent.analytics ? 'transform translate-x-6' : 'transform translate-x-1'
                                            }`}></div>
                                    </button>
                                </div>
                                <p className="text-sm text-gray-600">
                                    {getCookieCategoryDescription('analytics')}
                                </p>
                            </div>

                            {/* Marketing Cookies */}
                            <div className="border border-gray-200 rounded-lg p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-3">
                                        {getCategoryIcon('marketing')}
                                        <h3 className="font-semibold text-gray-900">Marketing Cookies</h3>
                                    </div>
                                    <button
                                        onClick={() => handleToggleCategory('marketing')}
                                        className={`w-12 h-6 rounded-full relative transition-colors ${tempConsent.marketing ? 'bg-purple-500' : 'bg-gray-300'
                                            }`}
                                    >
                                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${tempConsent.marketing ? 'transform translate-x-6' : 'transform translate-x-1'
                                            }`}></div>
                                    </button>
                                </div>
                                <p className="text-sm text-gray-600">
                                    {getCookieCategoryDescription('marketing')}
                                </p>
                            </div>

                            {/* Preference Cookies */}
                            <div className="border border-gray-200 rounded-lg p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-3">
                                        {getCategoryIcon('preferences')}
                                        <h3 className="font-semibold text-gray-900">Preference Cookies</h3>
                                    </div>
                                    <button
                                        onClick={() => handleToggleCategory('preferences')}
                                        className={`w-12 h-6 rounded-full relative transition-colors ${tempConsent.preferences ? 'bg-orange-500' : 'bg-gray-300'
                                            }`}
                                    >
                                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${tempConsent.preferences ? 'transform translate-x-6' : 'transform translate-x-1'
                                            }`}></div>
                                    </button>
                                </div>
                                <p className="text-sm text-gray-600">
                                    {getCookieCategoryDescription('preferences')}
                                </p>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-3">
                            <button
                                onClick={handleAcceptNecessary}
                                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                            >
                                Accept Necessary Only
                            </button>
                            <button
                                onClick={handleSaveSettings}
                                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                            >
                                Save My Preferences
                            </button>
                            <button
                                onClick={handleAcceptAll}
                                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                            >
                                Accept All
                            </button>
                        </div>

                        <p className="text-xs text-gray-500 mt-4 text-center">
                            You can change these settings at any time by clicking the cookie icon at the bottom of the page.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white shadow-lg z-40 border-t border-gray-700">
            <div className="container mx-auto px-4 py-4">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
                    {/* Cookie Icon and Message */}
                    <div className="flex items-center gap-4 flex-1">
                        <div className="flex-shrink-0">
                            <FaCookie className="h-8 w-8 text-yellow-400" />
                        </div>
                        <div className="text-center lg:text-left">
                            <h3 className="font-semibold text-white mb-1">We Value Your Privacy</h3>
                            <p className="text-sm text-gray-300">
                                We use cookies to enhance your browsing experience, provide personalized content,
                                and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
                            </p>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 justify-center lg:justify-end">
                        <button
                            onClick={() => setShowSettings(true)}
                            className="px-4 py-2 text-sm border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors font-medium"
                        >
                            Cookie Settings
                        </button>
                        <button
                            onClick={handleAcceptNecessary}
                            className="px-4 py-2 text-sm bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors font-medium"
                        >
                            Necessary Only
                        </button>
                        <button
                            onClick={handleAcceptAll}
                            className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                        >
                            Accept All
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CookieBanner;
