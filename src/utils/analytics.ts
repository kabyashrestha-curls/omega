// Enhanced Google Analytics integration with cookie consent
import { getCookieConsent } from './cookies';

declare global {
    interface Window {
        gtag: (...args: any[]) => void;
        dataLayer: any[];
    }
}

// Initialize Google Analytics with consent
export const initGoogleAnalytics = () => {
    const consent = getCookieConsent();

    // Set initial consent state
    window.gtag('consent', 'default', {
        analytics_storage: consent?.analytics ? 'granted' : 'denied',
        ad_storage: consent?.marketing ? 'granted' : 'denied',
        functionality_storage: consent?.preferences ? 'granted' : 'denied',
    });
};

// Update consent for Google Analytics
export const updateGoogleAnalyticsConsent = (consent: any) => {
    if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('consent', 'update', {
            analytics_storage: consent.analytics ? 'granted' : 'denied',
            ad_storage: consent.marketing ? 'granted' : 'denied',
            functionality_storage: consent.preferences ? 'granted' : 'denied',
        });
    }
};

// Track page view (only if analytics consent is given)
export const trackPageView = (url: string) => {
    const consent = getCookieConsent();

    if (consent?.analytics && typeof window !== 'undefined' && window.gtag) {
        window.gtag('config', process.env.NEXT_PUBLIC_GA_ID, {
            page_path: url,
        });
    }
};

// Track custom events (only if analytics consent is given)
export const trackEvent = (eventName: string, parameters?: any) => {
    const consent = getCookieConsent();

    if (consent?.analytics && typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', eventName, parameters);
    }
};

// Track property view
export const trackPropertyView = (propertyId: string, propertyTitle: string) => {
    trackEvent('property_view', {
        property_id: propertyId,
        property_title: propertyTitle,
        event_category: 'engagement',
    });
};

// Track property save/bookmark
export const trackPropertyBookmark = (propertyId: string, action: 'save' | 'remove') => {
    trackEvent('property_bookmark', {
        property_id: propertyId,
        action: action,
        event_category: 'engagement',
    });
};

// Track search
export const trackSearch = (searchTerm: string, resultsCount?: number) => {
    trackEvent('search', {
        search_term: searchTerm,
        results_count: resultsCount,
        event_category: 'engagement',
    });
};

// Track contact form submission
export const trackContactFormSubmit = (propertyId?: string) => {
    trackEvent('contact_form_submit', {
        property_id: propertyId,
        event_category: 'lead',
    });
};
