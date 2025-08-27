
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
          <PropertyReviewCTA />
          {/* Multi-column footer inspired by provided image, using home page colors */}
          <footer className="bg-slate-900 border-t border-gray-800 pt-14 pb-8 text-base text-stone-300">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
              <div>
                <h4 className="text-white font-semibold mb-3 text-lg">Omega Real Homes</h4>
                <p className="mb-3 text-base">Buy or Sell Properties for Free. Connect with Trusted Real Estate Professionals.</p>
                <p className="mb-3 text-base">© 2006 - {new Date().getFullYear()} Omega Real Homes. All rights reserved.</p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3 text-lg">Quick Links</h4>
                <ul className="space-y-2 text-base">
                  <li><a href="/" className="hover:text-white">Home</a></li>
                  <li><a href="/properties" className="hover:text-white">Properties</a></li>
                  <li><a href="/profiles" className="hover:text-white">Professionals</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3 text-lg">About</h4>
                <ul className="space-y-2 text-base">
                  <li><a href="/about" className="hover:text-white">About Us</a></li>
                  <li><a href="/privacy-policy" className="hover:text-white">Privacy Policy</a></li>
                  <li><a href="/cookie-policy" className="hover:text-white">Cookie Policy</a></li>
                  <li><a href="/terms" className="hover:text-white">Terms of Use</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3 text-lg">Contact</h4>
                <a href="tel:+977-1-2345678" className="block mb-3 text-base hover:text-white">+977-1-2345678</a>
                <a href="mailto:info@omegarealhomes.com" className="block text-base hover:text-white">info@omegarealhomes.com</a>
                <div className="flex space-x-6 mt-6">
                  <a href="#" aria-label="Facebook" className="hover:text-white"><svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.6 0 0 .6 0 1.326v21.348C0 23.4.6 24 1.326 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.104C23.4 24 24 23.4 24 22.674V1.326C24 .6 23.4 0 22.675 0"></path></svg></a>
                  <a href="#" aria-label="Twitter" className="hover:text-white"><svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557a9.83 9.83 0 01-2.828.775 4.932 4.932 0 002.165-2.724c-.951.555-2.005.959-3.127 1.184A4.92 4.92 0 0016.616 3c-2.717 0-4.92 2.206-4.92 4.917 0 .386.044.762.127 1.124C7.728 8.82 4.1 6.884 1.671 3.149c-.423.722-.666 1.561-.666 2.475 0 1.708.87 3.216 2.188 4.099a4.904 4.904 0 01-2.229-.616c-.054 1.997 1.397 3.872 3.448 4.292a4.936 4.936 0 01-2.224.084c.627 1.956 2.444 3.377 4.6 3.417A9.867 9.867 0 010 21.543a13.94 13.94 0 007.548 2.212c9.058 0 14.009-7.513 14.009-14.009 0-.213-.005-.425-.014-.636A10.025 10.025 0 0024 4.557z"></path></svg></a>
                  <a href="#" aria-label="YouTube" className="hover:text-white"><svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a2.994 2.994 0 00-2.112-2.112C19.425 3.5 12 3.5 12 3.5s-7.425 0-9.386.574A2.994 2.994 0 00.502 6.186C0 8.147 0 12 0 12s0 3.853.502 5.814a2.994 2.994 0 002.112 2.112C4.575 20.5 12 20.5 12 20.5s7.425 0 9.386-.574a2.994 2.994 0 002.112-2.112C24 15.853 24 12 24 12s0-3.853-.502-5.814zM9.545 15.568V8.432l6.545 3.568-6.545 3.568z"></path></svg></a>
                  <a href="#" aria-label="LinkedIn" className="hover:text-white"><svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11.75 20h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.25 11.268h-3v-5.604c0-1.337-.026-3.063-1.868-3.063-1.868 0-2.156 1.459-2.156 2.968v5.699h-3v-10h2.881v1.367h.041c.401-.761 1.381-1.563 2.841-1.563 3.039 0 3.601 2.002 3.601 4.604v5.592z"></path></svg></a>
                </div>
              </div>
            </div>
          </footer>
        </Suspense>
      </AuthProvider>
    </>
  );
}
