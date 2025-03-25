
"use client"
import CallToAction from "@/components/calltoaction";
import DxHero from "@/components/dxhero";
import FeaturedLists from "@/components/FeaturedLists";
import FlagCounter from "@/components/FlagCounter";
import { Hero } from "@/components/hero";

import ListingMapHeroX from "@/components/ListingMapHeroX";
import RecentPostsHome from "@/components/RecentPostsHome";
import { AuthProvider } from "@/context/AuthContext";
import LEPCHero from '@/components/LEPCHero';
import ProductsAndServices from '@/components/ProductAndServices';
import LepcCTA from "@/components/LepcCTA";
import LepcCTAx from "@/components/LepcCTAx";
import RealEstateHero from "@/components/RealEstateHero";
import PropertyList from "@/components/PropertyList";


export default function Home() {
  return (
    <>
      <AuthProvider>
        {/* Main Content */}
     

<RealEstateHero></RealEstateHero>
   
   

      </AuthProvider>
    </>
  );
}
