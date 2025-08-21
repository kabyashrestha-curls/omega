// src/pages/_app.tsx
"use client";

import { useEffect } from "react";
import { AppProps } from "next/app";
import { AuthProvider } from "@/context/AuthContext";

// Declare OneSignal on the window object for TypeScript
declare global {
  interface Window {
    OneSignal: any;
  }
}

function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Initialize OneSignal
      window.OneSignal = window.OneSignal || [];
      window.OneSignal.push(() => {
        window.OneSignal.init({
          appId: process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID, // public env variable
          notifyButton: { enable: true },                  // optional bell icon
          serviceWorkerPath: "/OneSignalSDKWorker.js",     // path to your service worker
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
