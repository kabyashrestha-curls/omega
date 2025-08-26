"use client";
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-4 border-t border-gray-800  pt-8 text-center text-stone-500 text-xs">
   

        {/* Copyright */}
      
          <p>&copy; 2006 - {new Date().getFullYear()} Omega Real Homes. All rights reserved.</p>
       
      </div>
    </footer>
  );
}
