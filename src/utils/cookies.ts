// Cookie utility functions for managing consent and cookie storage

export interface CookieConsent {
    necessary: boolean;
    analytics: boolean;
    marketing: boolean;
    preferences: boolean;
    timestamp: number;
    version: string;
}

export const COOKIE_CONSENT_KEY = 'omega-cookie-consent';
export const COOKIE_CONSENT_VERSION = '1.0';

// Default consent state - only necessary cookies are enabled by default
export const defaultConsent: CookieConsent = {
    necessary: true,
    analytics: false,
    marketing: false,
    preferences: false,
    timestamp: Date.now(),
    version: COOKIE_CONSENT_VERSION,
};

// Get cookie consent from localStorage
export const getCookieConsent = (): CookieConsent | null => {
    if (typeof window === 'undefined') return null;

    try {
        const stored = localStorage.getItem(COOKIE_CONSENT_KEY);
        if (!stored) return null;

        const consent = JSON.parse(stored) as CookieConsent;

        // Check if consent is outdated
        if (consent.version !== COOKIE_CONSENT_VERSION) {
            return null;
        }

        return consent;
    } catch (error) {
        console.error('Error parsing cookie consent:', error);
        return null;
    }
};

// Save cookie consent to localStorage
export const setCookieConsent = (consent: CookieConsent): void => {
    if (typeof window === 'undefined') return;

    try {
        const consentWithTimestamp = {
            ...consent,
            timestamp: Date.now(),
            version: COOKIE_CONSENT_VERSION,
        };

        localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consentWithTimestamp));

        // Dispatch custom event to notify other components
        window.dispatchEvent(new CustomEvent('cookieConsentChanged', {
            detail: consentWithTimestamp
        }));
    } catch (error) {
        console.error('Error saving cookie consent:', error);
    }
};

// Clear all non-necessary cookies based on consent
export const clearCookiesByConsent = (consent: CookieConsent): void => {
    if (typeof window === 'undefined') return;

    // Clear analytics cookies if not consented
    if (!consent.analytics) {
        // Clear Google Analytics cookies
        clearCookiesByPattern('_ga');
        clearCookiesByPattern('_gid');
        clearCookiesByPattern('_gat');
        clearCookiesByPattern('__utma');
        clearCookiesByPattern('__utmb');
        clearCookiesByPattern('__utmc');
        clearCookiesByPattern('__utmz');
    }

    // Clear marketing cookies if not consented
    if (!consent.marketing) {
        clearCookiesByPattern('_fbp');
        clearCookiesByPattern('_fbc');
        clearCookiesByPattern('fr');
        clearCookiesByPattern('ads');
    }

    // Clear preference cookies if not consented
    if (!consent.preferences) {
        clearCookiesByPattern('theme');
        clearCookiesByPattern('language');
        clearCookiesByPattern('currency');
    }
};

// Helper function to clear cookies by pattern
const clearCookiesByPattern = (pattern: string): void => {
    const cookies = document.cookie.split(';');

    cookies.forEach(cookie => {
        const [name] = cookie.split('=');
        const cleanName = name.trim();

        if (cleanName.includes(pattern)) {
            // Clear cookie by setting expiry to past date
            document.cookie = `${cleanName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
            document.cookie = `${cleanName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname};`;
            document.cookie = `${cleanName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${window.location.hostname};`;
        }
    });
};

// Set cookie with consent check
export const setCookie = (
    name: string,
    value: string,
    days: number = 365,
    category: keyof CookieConsent = 'necessary'
): boolean => {
    if (typeof window === 'undefined') return false;

    const consent = getCookieConsent();

    // If no consent given, only allow necessary cookies
    if (!consent && category !== 'necessary') {
        return false;
    }

    // Check if this category of cookies is consented
    if (consent && !consent[category]) {
        return false;
    }

    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));

    document.cookie = `${name}=${value}; expires=${expires.toUTCString()}; path=/; secure; samesite=strict`;
    return true;
};

// Get cookie value
export const getCookie = (name: string): string | null => {
    if (typeof window === 'undefined') return null;

    const nameEQ = name + '=';
    const cookies = document.cookie.split(';');

    for (let cookie of cookies) {
        cookie = cookie.trim();
        if (cookie.indexOf(nameEQ) === 0) {
            return cookie.substring(nameEQ.length);
        }
    }

    return null;
};

// Delete specific cookie
export const deleteCookie = (name: string): void => {
    if (typeof window === 'undefined') return;

    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname};`;
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${window.location.hostname};`;
};

// Check if user has given any consent (to show/hide banner)
export const hasGivenConsent = (): boolean => {
    return getCookieConsent() !== null;
};

// Accept all cookies
export const acceptAllCookies = (): void => {
    const consent: CookieConsent = {
        necessary: true,
        analytics: true,
        marketing: true,
        preferences: true,
        timestamp: Date.now(),
        version: COOKIE_CONSENT_VERSION,
    };

    setCookieConsent(consent);
};

// Accept only necessary cookies
export const acceptNecessaryCookies = (): void => {
    const consent: CookieConsent = {
        necessary: true,
        analytics: false,
        marketing: false,
        preferences: false,
        timestamp: Date.now(),
        version: COOKIE_CONSENT_VERSION,
    };

    setCookieConsent(consent);
    clearCookiesByConsent(consent);
};

// Get readable description for each cookie category
export const getCookieCategoryDescription = (category: keyof CookieConsent): string => {
    const descriptions = {
        necessary: 'Essential cookies required for the website to function properly. These cannot be disabled.',
        analytics: 'Help us understand how visitors interact with our website by collecting anonymous information.',
        marketing: 'Used to track visitors and display relevant advertisements and marketing content.',
        preferences: 'Remember your settings and preferences to enhance your browsing experience.',
        timestamp: '',
        version: '',
    };

    return descriptions[category] || '';
};
