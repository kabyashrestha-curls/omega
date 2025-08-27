
"use client"
import { Suspense } from 'react';
import { AuthProvider } from "@/context/AuthContext";

import RealEstateHero from "@/components/RealEstateHeroMonsoon";
import Link from "next/link";
import { FaPlus, FaUser, FaEye } from "react-icons/fa";
import PropertyReviewCTA from '@/components/PropertyReviewCTA';

export default function Home() {
  return (
    <>
      <AuthProvider>
        <Suspense fallback={<p>Loading...</p>}>
          <RealEstateHero></RealEstateHero>
          {/* Main Cards Row */}
          <section className="py-12 bg-slate-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-6 mb-8">
                {/* Card 1 - Add Property */}
                <Link href="/add-property" className="group">
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 text-center border border-gray-200 hover:border-slate-400 transform hover:-translate-y-1">
                    <div className="bg-gradient-to-tr from-slate-400 to-slate-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md">
                      <FaPlus className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-slate-700 transition-colors">
                      Add Property
                    </h3>
                    <p className="text-gray-500 text-xs leading-snug">
                      List your property quickly and connect with buyers or tenants.
                    </p>
                  </div>
                </Link>
                {/* Card 2 - Create Profile */}
                <Link href="/register" className="group">
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 text-center border border-gray-200 hover:border-slate-400 transform hover:-translate-y-1">
                    <div className="bg-gradient-to-tr from-slate-400 to-slate-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md">
                      <FaUser className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-slate-700 transition-colors">
                      Create Profile
                    </h3>
                    <p className="text-gray-500 text-xs leading-snug">
                      Build your profile and showcase expertise to attract clients.
                    </p>
                  </div>
                </Link>
                {/* Card 3 - Get Visibility */}
                <Link href="/profiles" className="group">
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 text-center border border-gray-200 hover:border-slate-400 transform hover:-translate-y-1">
                    <div className="bg-gradient-to-tr from-slate-400 to-slate-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md">
                      <FaEye className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-slate-700 transition-colors">
                      Get Visibility
                    </h3>
                    <p className="text-gray-500 text-xs leading-snug">
                      Browse professionals and find trusted real estate experts.
                    </p>
                  </div>
                </Link>
              </div>
              {/* Latest Section Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
                <Link href="/profiles" className="group">
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 text-center border border-gray-200 hover:border-slate-400 transform hover:-translate-y-1">
                    <div className="bg-gradient-to-tr from-slate-400 to-slate-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md">
                      <FaUser className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-slate-700 transition-colors">Latest Professionals</h3>
                    <p className="text-gray-500 text-xs leading-snug">See the newest professionals who joined our platform.</p>
                  </div>
                </Link>
                <Link href="/properties" className="group">
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 text-center border border-gray-200 hover:border-slate-400 transform hover:-translate-y-1">
                    <div className="bg-gradient-to-tr from-slate-400 to-slate-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md">
                      <FaPlus className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-slate-700 transition-colors">Latest Properties</h3>
                    <p className="text-gray-500 text-xs leading-snug">Browse the newest properties listed on our platform.</p>
                  </div>
                </Link>
              </div>
            </div>
          </section>
          <PropertyReviewCTA></PropertyReviewCTA>
        </Suspense>
      </AuthProvider>
    </>
  );
}
