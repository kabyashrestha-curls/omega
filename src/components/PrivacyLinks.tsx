"use client";

import Link from 'next/link';
import { useCookieConsent } from '@/context/CookieContext';
import { FaCookie } from 'react-icons/fa';

const PrivacyLinks: React.FC = () => {
    const { showSettings, hasConsent } = useCookieConsent();

    return (
        <div className="flex flex-wrap gap-4 items-center text-sm">
            <Link
                href="/cookie-policy"
                className="text-gray-400 hover:text-white transition-colors"
            >
                Cookie Policy
            </Link>

            {hasConsent && (
                <button
                    onClick={showSettings}
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-1"
                >
                    <FaCookie className="h-3 w-3" />
                    Cookie Settings
                </button>
            )}

            <Link
                href="/privacy-policy"
                className="text-gray-400 hover:text-white transition-colors"
            >
                Privacy Policy
            </Link>

            <Link
                href="/terms-of-service"
                className="text-gray-400 hover:text-white transition-colors"
            >
                Terms of Service
            </Link>
        </div>
    );
};

export default PrivacyLinks;
