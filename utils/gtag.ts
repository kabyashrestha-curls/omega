// utils/gtag.ts
import { getCookieConsent } from '@/utils/cookies';

export const GA_TRACKING_ID = 'G-93N9EG1FRL';

// Log the pageview with the URL (only if analytics consent is given)
export const pageview = (url: string) => {
  const consent = getCookieConsent();

  if (consent?.analytics && typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('config', GA_TRACKING_ID, {
      page_path: url,
    });
  }
};

// Log specific events (only if analytics consent is given)
export const event = ({
  action,
  category,
  label,
  value,
}: {
  action: string;
  category: string;
  label: string;
  value?: number;
}) => {
  const consent = getCookieConsent();

  if (consent?.analytics && typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', action, {
      event_category: category,
      event_label: label,
      value,
    });
  }
};
