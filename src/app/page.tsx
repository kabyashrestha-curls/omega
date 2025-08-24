
"use client"
import { Suspense } from 'react';
import { AuthProvider } from "@/context/AuthContext";

import RealEstateHero from "@/components/RealEstateHeroMonsoon";
import IconsBelowHeader from "@/components/IconsBelowHeader";
import PropertyReviewCTA from '@/components/PropertyReviewCTA';

export default function Home() {
  return (
    <>
      <AuthProvider>
        <Suspense fallback={<p>Loading...</p>}>
          <RealEstateHero></RealEstateHero>
          <IconsBelowHeader />
          <PropertyReviewCTA></PropertyReviewCTA>
        </Suspense>
      </AuthProvider>
    </>
  );
}
