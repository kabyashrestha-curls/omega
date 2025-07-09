import { Inter } from 'next/font/google';
import './globals.css';
import { Footer } from '@/components/footer';
import Nav from '@/components/Nav';
import { AuthProvider } from '@/context/AuthContext';
import PropertyLinks from '@/components/PropertyLink';
import { AnalyticsTracker } from '@/components/AnalyticsProvider';
import PropertyReviewCTA from '@/components/PropertyReviewCTA';

const inter = Inter({ subsets: ['latin'] });

// Metadata info for homepage
const siteTitle = 'Omega Real Homes';
const siteDescription = 'Buy or Sell Properties for Free. Connect with Trusted Real Estate Professionals.';
const siteUrl = 'https://omegarealhomes.com';
const siteImage = '/uploads/logo.png'; // Replace with your homepage OG image URL

// JSON-LD structured data for homepage (Organization + WebSite schema)
const jsonLd = {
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
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* Primary Meta Tags */}
        <title>{siteTitle}</title>
        <meta name="description" content={siteDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={siteTitle} />
        <meta property="og:description" content={siteDescription} />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:image" content={siteImage} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={siteTitle} />
        <meta name="twitter:description" content={siteDescription} />
        <meta name="twitter:image" content={siteImage} />

        {/* Structured Data JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Google Analytics Script */}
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
      </head>
      <body className={inter.className}>
        <AuthProvider>
          <Nav />
          <AnalyticsTracker />
          <main className="w-full bg-slate-100">{children}</main>
        </AuthProvider>
      
        <Footer />
      </body>
    </html>
  );
}
