"use client"
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { pageview } from '../..//utils/gtag';
import { useCookieConsent } from '@/context/CookieContext';

export function AnalyticsTracker() {
  const pathname = usePathname();
  const { consent, isLoading } = useCookieConsent();

  useEffect(() => {
    // Only track if analytics cookies are consented and not loading
    if (pathname && !isLoading && consent.analytics) {
      pageview(pathname);
    }
  }, [pathname, consent.analytics, isLoading]);

  return null;
}
