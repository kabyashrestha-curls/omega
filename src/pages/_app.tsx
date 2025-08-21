"use client";

import { useEffect } from "react";
import { AppProps } from "next/app";
import { AuthProvider } from "@/context/AuthContext";

// ✅ Declare OneSignal globally so TypeScript knows about it
declare global {
  interface Window {
    OneSignal: any;
  }
}

function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.OneSignal = window.OneSignal || [];
      window.OneSignal.push(() => {
        window.OneSignal.init({
          appId: process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID,
          notifyButton: { enable: true },
          serviceWorkerPath: "/OneSignalSDKWorker.js",
          serviceWorkerUpdaterPath: "/OneSignalSDKUpdaterWorker.js",
        });

        // Show the prompt to allow notifications
        window.OneSignal.showNativePrompt();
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
