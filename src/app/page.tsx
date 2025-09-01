
"use client"
import { Suspense } from 'react';
import { AuthProvider } from "@/context/AuthContext";

import RealEstateHero from "@/components/RealEstateHeroMonsoon";
import Link from "next/link";
import { FaPlus, FaUser, FaEye } from "react-icons/fa";
import PropertyReviewCTA from '@/components/PropertyReviewCTA';
import FeaturedPropertiesCompact from '@/components/FeaturedPropertiesCompact';

import LatestProperties from '@/components/LatestProperties';
import IconsBelowHeader from '@/components/IconsBelowHeader';
import LatestProfessionals from '@/components/LatestProfessionals';


export default function Home() {
  return (
    <>
      <AuthProvider>
        <Suspense fallback={<p>Loading...</p>}>
          <RealEstateHero></RealEstateHero>
<IconsBelowHeader></IconsBelowHeader>
     
  <LatestProperties></LatestProperties>
        <LatestProfessionals></LatestProfessionals>

          <PropertyReviewCTA />

        </Suspense>
      </AuthProvider>
    </>
  );
}
