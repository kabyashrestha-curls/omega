// app/dashboard/layout.tsx
"use client"
// app/dashboard/layout.tsx

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import jwt from 'jsonwebtoken';
import Categories from "@/components/Categories";
import RecentPosts from "@/components/RecentPosts";
import UserSidebar from "@/components/UserSidebar";
import PopularPosts from "@/components/PopularPosts";
import DashboardBreadcrumbs from "@/components/DashboardBreadcrumbs";



interface DecodedToken {
  userId: number;
  email: string;
  exp: number;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    const checkToken = () => {
      const token = localStorage.getItem('token');
      if (token) {
        const decodedToken = jwt.decode(token) as DecodedToken | null;

        if (decodedToken && decodedToken.exp) {
          const currentTime = Math.floor(Date.now() / 1000); // Current time in seconds
          if (decodedToken.exp < currentTime) {
            // Token expired
            localStorage.removeItem('token');
            router.replace('/login'); // Redirect to login
            return;
          }
        } else {
          // Token is invalid or missing
          localStorage.removeItem('token');
          router.replace('/login'); // Redirect to login
        }
      } else {
        router.replace('/login'); // Redirect to login if no token is found
      }
    };

    // Check token immediately on mount
    checkToken();

    // Set up timer to check token every 30 seconds
    const intervalId = setInterval(checkToken, 30 * 1000); // Check every 30 seconds

    // Cleanup interval on component unmount
    return () => clearInterval(intervalId);
  }, [router]);

  return (
    <section>
      <DashboardBreadcrumbs />
      <div className="grid grid-cols-1 md:grid-cols-4">
        <div className="col-span-1 bg-slate-700 p-3">
          <UserSidebar />
        </div>
        <div className="col-span-3 bg-slate-500 ">
          {children}
        </div>
      </div>
    </section>
  );
}
