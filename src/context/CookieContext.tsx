"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
    CookieConsent,
    getCookieConsent,
    setCookieConsent,
    clearCookiesByConsent,
    defaultConsent,
    hasGivenConsent
} from '../utils/cookies';

interface CookieContextType {
    consent: CookieConsent;
    hasConsent: boolean;
    showBanner: boolean;
    updateConsent: (newConsent: Partial<CookieConsent>) => void;
    acceptAll: () => void;
    acceptNecessary: () => void;
    hideBanner: () => void;
    showSettings: () => void;
    isLoading: boolean;
}

const CookieContext = createContext<CookieContextType | undefined>(undefined);

export const useCookieConsent = () => {
    const context = useContext(CookieContext);
    if (!context) {
        throw new Error('useCookieConsent must be used within a CookieProvider');
    }
    return context;
};

interface CookieProviderProps {
    children: ReactNode;
}

export const CookieProvider: React.FC<CookieProviderProps> = ({ children }) => {
    const [consent, setConsent] = useState<CookieConsent>(defaultConsent);
    const [hasConsent, setHasConsent] = useState<boolean>(false);
    const [showBanner, setShowBanner] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    // Load consent on mount
    useEffect(() => {
        const loadConsent = () => {
            const storedConsent = getCookieConsent();
            const hasGivenConsentBefore = hasGivenConsent();

            if (storedConsent) {
                setConsent(storedConsent);
                setHasConsent(true);
                setShowBanner(false);
            } else {
                setConsent(defaultConsent);
                setHasConsent(false);
                // Show banner after a small delay to avoid flash
                setTimeout(() => setShowBanner(true), 500);
            }

            setIsLoading(false);
        };

        // Only run on client side
        if (typeof window !== 'undefined') {
            loadConsent();
        }
    }, []);

    // Listen for cookie consent changes from other tabs/windows
    useEffect(() => {
        if (typeof window === 'undefined') return;

        const handleConsentChange = (event: CustomEvent<CookieConsent>) => {
            setConsent(event.detail);
            setHasConsent(true);
            setShowBanner(false);
        };

        window.addEventListener('cookieConsentChanged', handleConsentChange as EventListener);

        return () => {
            window.removeEventListener('cookieConsentChanged', handleConsentChange as EventListener);
        };
    }, []);

    const updateConsent = (newConsent: Partial<CookieConsent>) => {
        const updatedConsent = {
            ...consent,
            ...newConsent,
            necessary: true, // Always keep necessary cookies enabled
        };

        setConsent(updatedConsent);
        setCookieConsent(updatedConsent);
        setHasConsent(true);
        setShowBanner(false);

        // Clear cookies that are no longer consented to
        clearCookiesByConsent(updatedConsent);
    };

    const acceptAll = () => {
        const allAcceptedConsent: CookieConsent = {
            necessary: true,
            analytics: true,
            marketing: true,
            preferences: true,
            timestamp: Date.now(),
            version: consent.version,
        };

        setConsent(allAcceptedConsent);
        setCookieConsent(allAcceptedConsent);
        setHasConsent(true);
        setShowBanner(false);
    };

    const acceptNecessary = () => {
        const necessaryOnlyConsent: CookieConsent = {
            necessary: true,
            analytics: false,
            marketing: false,
            preferences: false,
            timestamp: Date.now(),
            version: consent.version,
        };

        setConsent(necessaryOnlyConsent);
        setCookieConsent(necessaryOnlyConsent);
        setHasConsent(true);
        setShowBanner(false);

        // Clear non-necessary cookies
        clearCookiesByConsent(necessaryOnlyConsent);
    };

    const hideBanner = () => {
        setShowBanner(false);
    };

    const showSettings = () => {
        setShowBanner(true);
    };

    const value: CookieContextType = {
        consent,
        hasConsent,
        showBanner,
        updateConsent,
        acceptAll,
        acceptNecessary,
        hideBanner,
        showSettings,
        isLoading,
    };

    return (
        <CookieContext.Provider value={value}>
            {children}
        </CookieContext.Provider>
    );
};
