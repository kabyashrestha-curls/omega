import { Inter } from 'next/font/google';
import './globals.css';
import { Footer } from '@/components/footer';
import Nav from '@/components/Nav';
import { AuthProvider } from '@/context/AuthContext';
import { BookmarkProvider } from '@/context/BookmarkContext';
import { AnalyticsTracker } from '@/components/AnalyticsProvider';
import ConditionalBreadcrumbs from '@/components/ConditionalBreadcrumbs';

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
            <Nav />
            <ConditionalBreadcrumbs />
            <AnalyticsTracker />
            <main className="w-full bg-slate-100">{children}</main>
          </BookmarkProvider>
        </AuthProvider>
        <Footer />

        {/* Keep JSON-LD and analytics here if needed */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: siteTitle,
              url: siteUrl,
              description: siteDescription,
              publisher: {
                '@type': 'Organization',
                name: siteTitle,
                url: siteUrl,
                logo: {
                  '@type': 'ImageObject',
                  url: siteImage,
                },
              },
            }),
          }}
        />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-93N9EG1FRL"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-93N9EG1FRL');
            `,
          }}
        />
      </body>
    </html>
  );
}
