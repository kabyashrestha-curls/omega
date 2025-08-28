
"use client"
import { Suspense } from 'react';
import { AuthProvider } from "@/context/AuthContext";

import RealEstateHero from "@/components/RealEstateHeroMonsoon";
import Link from "next/link";
import { FaPlus, FaUser, FaEye } from "react-icons/fa";
import PropertyReviewCTA from '@/components/PropertyReviewCTA';
import FeaturedPropertiesCompact from '@/components/FeaturedPropertiesCompact';
import LatestProfessionals from '@/components/LatestProfessionals';
import LatestProperties from '@/components/LatestProperties';
import PropertyTypeSelector from '@/components/PropertySearch/PropertyTypeSelector';


export default function Home() {
  return (
    <>
      <AuthProvider>
        <Suspense fallback={<p>Loading...</p>}>
          <RealEstateHero></RealEstateHero>

          {/* Main CTA Button */}
          <section className="py-20 bg-gradient-to-r from-slate-900 to-slate-700 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-white mb-6">Find Your Perfect Property</h2>
              <Link href="/property-search">
                <button className="px-8 py-4 rounded-lg bg-white/20 text-white text-xl font-semibold shadow-lg hover:bg-white/30 transition">
                  Let us know what you're looking for
                </button>
              </Link>
            </div>
          </section>

          <LatestProperties></LatestProperties>
          <LatestProfessionals></LatestProfessionals>

          <PropertyReviewCTA />

        </Suspense>
      </AuthProvider>
    </>
  );
}
