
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
          {/* Unified CTA + Footer Section */}
          <footer className="bg-slate-800 text-stone-200 pt-12 border-t border-gray-700">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-10 border-b border-gray-700">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold mb-2 text-white">Want a Professional Property Review?</h2>
                  <p className="text-stone-300 text-base mb-4">We offer premium services like photography, drone videography, 3D modeling, simulations & land surveying.</p>
                </div>
                <div className="flex flex-wrap items-center gap-6 text-base text-stone-200">
                  <span className="flex items-center gap-2 hover:text-lime-400 transition"><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="1.5em" width="1.5em" xmlns="http://www.w3.org/2000/svg"><path d="M512 144v288c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V144c0-26.5 21.5-48 48-48h88l12.3-32.9c7-18.7 24.9-31.1 44.9-31.1h125.5c20 0 37.9 12.4 44.9 31.1L376 96h88c26.5 0 48 21.5 48 48zM376 288c0-66.2-53.8-120-120-120s-120 53.8-120 120 53.8 120 120 120 120-53.8 120-120zm-32 0c0 48.5-39.5 88-88 88s-88-39.5-88-88 39.5-88 88-88 88 39.5 88 88z"></path></svg> Photo</span>
                  <span className="flex items-center gap-2 hover:text-lime-400 transition"><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 576 512" height="1.5em" width="1.5em" xmlns="http://www.w3.org/2000/svg"><path d="M336.2 64H47.8C21.4 64 0 85.4 0 111.8v288.4C0 426.6 21.4 448 47.8 448h288.4c26.4 0 47.8-21.4 47.8-47.8V111.8c0-26.4-21.4-47.8-47.8-47.8zm189.4 37.7L416 177.3v157.4l109.6 75.5c21.2 14.6 50.4-.3 50.4-25.8V127.5c0-25.4-29.1-40.4-50.4-25.8z"></path></svg> Drone</span>
                  <span className="flex items-center gap-2 hover:text-lime-400 transition"><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="1.5em" width="1.5em" xmlns="http://www.w3.org/2000/svg"><path d="M488.6 250.2L392 214V105.5c0-15-9.3-28.4-23.4-33.7l-100-37.5c-8.1-3.1-17.1-3.1-25.3 0l-100 37.5c-14.1 5.3-23.4 18.7-23.4 33.7V214l-96.6 36.2C9.3 255.5 0 268.9 0 283.9V394c0 13.6 7.7 26.1 19.9 32.2l100 50c10.1 5.1 22.1 5.1 32.2 0l103.9-52 103.9 52c10.1 5.1 22.1 5.1 32.2 0l100-50c12.2-6.1 19.9-18.6 19.9-32.2V283.9c0-15-9.3-28.4-23.4-33.7zM358 214.8l-85 31.9v-68.2l85-37v73.3zM154 104.1l102-38.2 102 38.2v.6l-102 41.4-102-41.4v-.6zm84 291.1l-85 42.5v-79.1l85-38.8v75.4zm0-112l-102 41.4-102-41.4v-.6l102-38.2 102 38.2v.6zm240 112l-85 42.5v-79.1l85-38.8v75.4zm0-112l-102 41.4-102-41.4v-.6l102-38.2 102 38.2v.6z"></path></svg> 3D</span>
                  <span className="flex items-center gap-2 hover:text-lime-400 transition"><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 576 512" height="1.5em" width="1.5em" xmlns="http://www.w3.org/2000/svg"><path d="M288 0c-69.59 0-126 56.41-126 126 0 56.26 82.35 158.8 113.9 196.02 6.39 7.54 17.82 7.54 24.2 0C331.65 284.8 414 182.26 414 126 414 56.41 357.59 0 288 0zm0 168c-23.2 0-42-18.8-42-42s18.8-42 42-42 42 18.8 42 42-18.8 42-42 42zM20.12 215.95A32.006 32.006 0 0 0 0 245.66v250.32c0 11.32 11.43 19.06 21.94 14.86L160 448V214.92c-8.84-15.98-16.07-31.54-21.25-46.42L20.12 215.95zM288 359.67c-14.07 0-27.38-6.18-36.51-16.96-19.66-23.2-40.57-49.62-59.49-76.72v182l192 64V266c-18.92 27.09-39.82 53.52-59.49 76.72-9.13 10.77-22.44 16.95-36.51 16.95zm266.06-198.51L416 224v288l139.88-55.95A31.996 31.996 0 0 0 576 426.34V176.02c0-11.32-11.43-19.06-21.94-14.86z"></path></svg> Survey</span>
                  <span className="flex items-center gap-2 hover:text-lime-400 transition"><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 384 512" height="1.5em" width="1.5em" xmlns="http://www.w3.org/2000/svg"><path d="M288 248v28c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-28c0-6.6 5.4-12 12-12h168c6.6 0 12-5.4 12-12zm-12 72H108c-6.6 0-12 5.4-12 12v28c0 6.6 5.4 12 12 12h168c6.6 0 12-5.4 12-12v-28c0-6.6-5.4-12-12-12zm108-188.1V464c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V48C0 21.5 21.5 0 48 0h204.1C264.8 0 277 5.1 286 14.1L369.9 98c9 8.9 14.1 21.2 14.1 33.9zm-128-80V128h76.1L256 51.9zM336 464V176H232c-13.3 0-24-10.7-24-24V48H48v416h288z"></path></svg> Report</span>
                </div>
                <div className="mt-6 md:mt-0"><a href="/contact"><span className="inline-block bg-lime-600 hover:bg-lime-700 text-white font-semibold text-base px-7 py-3 rounded-lg transition shadow">Contact</span></a></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-10 py-10">
                <div>
                  <h4 className="text-white font-semibold mb-3 text-lg">Omega Real Homes</h4>
                  <p className="mb-3">Buy or Sell Properties for Free.<br />Connect with Trusted Real Estate Professionals.</p>
                  <p className="mb-3 text-white" style={{color: '#fff'}}>© 2006 - {new Date().getFullYear()} Omega Real Homes. All rights reserved.</p>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-3 text-lg">Quick Links</h4>
                  <ul className="space-y-2 text-base">
                    <li><a href="/" className="hover:text-lime-400 transition">Home</a></li>
                    <li><a href="/properties" className="hover:text-lime-400 transition">Properties</a></li>
                    <li><a href="/profiles" className="hover:text-lime-400 transition">Professionals</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-3 text-lg">About</h4>
                  <ul className="space-y-2 text-base">
                    <li><a href="/about" className="hover:text-lime-400 transition">About Us</a></li>
                    <li><a href="/privacy-policy" className="hover:text-lime-400 transition">Privacy Policy</a></li>
                    <li><a href="/cookie-policy" className="hover:text-lime-400 transition">Cookie Policy</a></li>
                    <li><a href="/terms" className="hover:text-lime-400 transition">Terms of Use</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-3 text-lg">Contact</h4>
                  <a href="tel:+977-1-2345678" className="block mb-3 text-base hover:text-lime-400 transition">+977-1-2345678</a>
                  <a href="mailto:info@omegarealhomes.com" className="block text-base hover:text-lime-400 transition">info@omegarealhomes.com</a>
                  <div className="flex space-x-4 mt-4">
                    <a href="#" aria-label="Facebook" className="hover:text-lime-400 transition"><svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.6 0 0 .6 0 1.326v21.348C0 23.4.6 24 1.326 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.104C23.4 24 24 23.4 24 22.674V1.326C24 .6 23.4 0 22.675 0"></path></svg></a>
                    <a href="#" aria-label="Twitter" className="hover:text-lime-400 transition"><svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557a9.83 9.83 0 01-2.828.775 4.932 4.932 0 002.165-2.724c-.951.555-2.005.959-3.127 1.184A4.92 4.92 0 0016.616 3c-2.717 0-4.92 2.206-4.92 4.917 0 .386.044.762.127 1.124C7.728 8.82 4.1 6.884 1.671 3.149c-.423.722-.666 1.561-.666 2.475 0 1.708.87 3.216 2.188 4.099a4.904 4.904 0 01-2.229-.616c-.054 1.997 1.397 3.872 3.448 4.292a4.936 4.936 0 01-2.224.084c.627 1.956 2.444 3.377 4.6 3.417A9.867 9.867 0 010 21.543a13.94 13.94 0 007.548 2.212c9.058 0 14.009-7.513 14.009-14.009 0-.213-.005-.425-.014-.636A10.025 10.025 0 0024 4.557z"></path></svg></a>
                    <a href="#" aria-label="YouTube" className="hover:text-lime-400 transition"><svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a2.994 2.994 0 00-2.112-2.112C19.425 3.5 12 3.5 12 3.5s-7.425 0-9.386.574A2.994 2.994 0 00.502 6.186C0 8.147 0 12 0 12s0 3.853.502 5.814a2.994 2.994 0 002.112 2.112C4.575 20.5 12 20.5 12 20.5s7.425 0 9.386-.574a2.994 2.994 0 002.112-2.112C24 15.853 24 12 24 12s0-3.853-.502-5.814zM9.545 15.568V8.432l6.545 3.568-6.545 3.568z"></path></svg></a>
                    <a href="#" aria-label="LinkedIn" className="hover:text-lime-400 transition"><svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11.75 20h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.25 11.268h-3v-5.604c0-1.337-.026-3.063-1.868-3.063-1.868 0-2.156 1.459-2.156 2.968v5.699h-3v-10h2.881v1.367h.041c.401-.761 1.381-1.563 2.841-1.563 3.039 0 3.601 2.002 3.601 4.604v5.592z"></path></svg></a>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </Suspense>
      </AuthProvider>
    </>
  );
}
