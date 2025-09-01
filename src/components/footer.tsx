"use client";
import Link from "next/link";
import ROICalculatorButton from "./ROICalculatorButton";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-stone-500 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
        {/* Links */}
        <div className="flex flex-wrap gap-6 text-[10px] font-semibold uppercase tracking-wider">
          <Link href="/about" className="hover:text-lime-400 transition-all duration-300">
            About Us
          </Link>
          <Link href="/privacy-policy" className="hover:text-lime-400 transition-all duration-300">
            Privacy Policy
          </Link>
          <Link href="/cookie-settings" className="hover:text-lime-400 transition-all duration-300">
            Cookie Settings
          </Link>
          <Link href="/terms" className="hover:text-lime-400 transition-all duration-300">
            Terms of Use
          </Link>
          <ROICalculatorButton />
        </div>

        {/* Copyright */}
        <p className="text-[10px] text-stone-500 font-medium">
          &copy; 2006 - {new Date().getFullYear()} Omega Real Homes. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
