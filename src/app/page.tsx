
"use client"
import { Suspense } from 'react';
import { AuthProvider } from "@/context/AuthContext";

import RealEstateHero from "@/components/RealEstateHeroMonsoon";

export default function Home() {
  return (
    <>
      <AuthProvider>
      <Suspense fallback={<p>Loading...</p>}>
      <RealEstateHero></RealEstateHero>
    </Suspense>


   

      </AuthProvider>
    </>
  );
}
