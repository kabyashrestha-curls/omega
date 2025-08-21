// src/pages/_app.tsx
"use client"
import { useEffect } from 'react';
import { AppProps } from 'next/app';
import { AuthProvider } from '@/context/AuthContext';

function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Initialize OneSignal
      window.OneSignal = window.OneSignal || [];
      OneSignal.push(() => {
        OneSignal.init({
          appId: process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID, // use public env variable
          notifyButton: { enable: true },                  // optional subscription button
          serviceWorkerPath: '/OneSignalSDKWorker.js',     // your service worker
        });
      });
    }
  }, []);

  return (
    <AuthProvider>
      <Component {...pageProps} />
    </AuthProvider>
  );
}

export default MyApp;
