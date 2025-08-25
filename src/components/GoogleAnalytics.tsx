"use client";

import { useEffect } from 'react';
import Script from 'next/script';
import { useCookieConsent } from '@/context/CookieContext';
import { updateGoogleAnalyticsConsent } from '@/utils/analytics';

const GA_TRACKING_ID = 'G-93N9EG1FRL';

const GoogleAnalytics: React.FC = () => {
    const { consent, hasConsent, isLoading } = useCookieConsent();

    // Update Google Analytics consent when cookie preferences change
    useEffect(() => {
        if (!isLoading && hasConsent) {
            updateGoogleAnalyticsConsent(consent);
        }
    }, [consent, hasConsent, isLoading]);

    // Only load GA if we have consent or if analytics are allowed
    if (isLoading) return null;

    return (
        <>
            <Script
                strategy="afterInteractive"
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
            />
            <Script
                id="gtag-init"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            // Set default consent state
            gtag('consent', 'default', {
              analytics_storage: '${consent.analytics ? 'granted' : 'denied'}',
              ad_storage: '${consent.marketing ? 'granted' : 'denied'}',
              functionality_storage: '${consent.preferences ? 'granted' : 'denied'}',
            });

            gtag('config', '${GA_TRACKING_ID}', {
              page_title: document.title,
              page_location: window.location.href,
            });
          `,
                }}
            />
        </>
    );
};

export default GoogleAnalytics;
