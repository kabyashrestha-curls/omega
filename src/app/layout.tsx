import { Inter } from 'next/font/google';
import './globals.css';
import { Footer } from '@/components/footer';
import Nav from '@/components/Nav';
import { AuthProvider } from '@/context/AuthContext';
import { BookmarkProvider } from '@/context/BookmarkContext';
import { CookieProvider } from '@/context/CookieContext';
import { AnalyticsTracker } from '@/components/AnalyticsProvider';
import ConditionalBreadcrumbs from '@/components/ConditionalBreadcrumbs';
import CookieBanner from '@/components/CookieBanner';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import Script from 'next/script';

const inter = Inter({ subsets: ['latin'] });

const siteTitle = 'Omega Real Homes';
const siteDescription =
  'Buy or Sell Properties for Free. Connect with Trusted Real Estate Professionals.';
const siteUrl = 'https://omegarealhomes.com';
const siteImage = `${siteUrl}/uploads/logo.png`;

export const metadata = {
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    type: 'website',
    images: [
      {
        url: siteImage,
        width: 1200,
        height: 630,
        alt: 'Omega Real Homes Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: [siteImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <BookmarkProvider>
            <CookieProvider>
              <Nav />
              <ConditionalBreadcrumbs />
              <AnalyticsTracker />
              <GoogleAnalytics />
              <main className="w-full bg-slate-100">{children}</main>
              <CookieBanner />
            </CookieProvider>
          </BookmarkProvider>
        </AuthProvider>
        <Footer />

        {/* ✅ OneSignal Web Push */}
        <Script
          src="https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js"
          strategy="afterInteractive"
          defer
        />
        <Script id="onesignal-init" strategy="afterInteractive">
          {`
            window.OneSignalDeferred = window.OneSignalDeferred || [];
            OneSignalDeferred.push(async function(OneSignal) {
              await OneSignal.init({
                appId: "066da817-a348-4eb0-bc7a-05286b37b042",
              });
            });
          `}
        </Script>
      </body>
    </html>
  );
}
