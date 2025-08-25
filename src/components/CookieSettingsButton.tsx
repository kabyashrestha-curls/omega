"use client";

import React, { useState } from 'react';
import { useCookieConsent } from '@/context/CookieContext';
import { FaCookie, FaCog, FaTimes } from 'react-icons/fa';

const CookieSettingsButton: React.FC = () => {
    const { hasConsent, showSettings, consent } = useCookieConsent();
    const [isExpanded, setIsExpanded] = useState(false);

    // Don't show if user hasn't given any consent yet (banner will be showing)
    if (!hasConsent) return null;

    return (
        <>
            {/* Floating Cookie Button */}
            <div className="fixed bottom-6 right-6 z-30">
                <div className="relative">
                    {/* Expanded Info Panel */}
                    {isExpanded && (
                        <div className="absolute bottom-16 right-0 bg-white shadow-lg rounded-lg p-4 w-80 border border-gray-200">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                                    <FaCookie className="h-4 w-4 text-orange-500" />
                                    Cookie Status
                                </h3>
                                <button
                                    onClick={() => setIsExpanded(false)}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <FaTimes className="h-4 w-4" />
                                </button>
                            </div>

                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Necessary:</span>
                                    <span className="text-green-600 font-medium">✓ Active</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Analytics:</span>
                                    <span className={`font-medium ${consent.analytics ? 'text-green-600' : 'text-red-500'}`}>
                                        {consent.analytics ? '✓ Active' : '✗ Disabled'}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Marketing:</span>
                                    <span className={`font-medium ${consent.marketing ? 'text-green-600' : 'text-red-500'}`}>
                                        {consent.marketing ? '✓ Active' : '✗ Disabled'}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Preferences:</span>
                                    <span className={`font-medium ${consent.preferences ? 'text-green-600' : 'text-red-500'}`}>
                                        {consent.preferences ? '✓ Active' : '✗ Disabled'}
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={() => {
                                    showSettings();
                                    setIsExpanded(false);
                                }}
                                className="w-full mt-3 px-3 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors font-medium"
                            >
                                Change Settings
                            </button>

                            <p className="text-xs text-gray-500 mt-2">
                                Last updated: {new Date(consent.timestamp).toLocaleDateString()}
                            </p>
                        </div>
                    )}

                    {/* Main Cookie Button */}
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 group"
                        title="Cookie Settings"
                    >
                        <FaCookie className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </>
    );
};

export default CookieSettingsButton;
