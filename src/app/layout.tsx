// app/layout.tsx or your project’s main layout file

import { Inter } from 'next/font/google';
import './globals.css';
import { Footer } from '@/components/footer';
import Nav from '@/components/Nav';
import { AuthProvider } from '@/context/AuthContext';
import PropertyLinks from '@/components/PropertyLink';
import { AnalyticsTracker } from '@/components/AnalyticsProvider'; // ⬅️ Make sure this path is correct

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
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
          <AnalyticsTracker /> {/* ✅ Add tracking here */}
          <main className="w-full bg-slate-100">{children}</main>
        </AuthProvider>
        <PropertyLinks />
        <Footer />
      </body>
    </html>
  );
}
