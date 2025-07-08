import { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Footer } from '@/components/footer';
import Nav from '@/components/Nav';
import { AuthProvider } from '@/context/AuthContext';
import { Analytics } from "@vercel/analytics/react";
import EyeBro from '@/components/EyeBro';
import PropertyLinks from '@/components/PropertyLink';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <Nav />

          {/* Full-width main */}
          <main className="w-full bg-slate-100">
            {children}
          </main>

        </AuthProvider>
        <PropertyLinks />
        <Footer />
      </body>
    </html>
  );
}
