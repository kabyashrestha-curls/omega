"use client";

import Link from "next/link";
import React from "react";

const LepcCTAx: React.FC = () => {
  return (
    <section className="relative bg-gray-100   shadow-lg overflow-hidden">
      <div className="max-w-full mx-auto grid grid-cols-1 md:grid-cols-2 relative z-10">
        {/* Left Column: CTA */}
        <div className="bg-slate-800 text-blue-600 p-8 flex flex-col justify-center items-center md:items-start relative">
          <h2 className="text-3xl font-bold mb-4">Make Your Footprint Global</h2>
          <p className="text-lg mb-6">
            Supply to the <span className="font-extrabold uppercase">Largest Market</span>, <br />
            Source from the <span className="font-extrabold uppercase">Largest Supplier Network</span>.
          </p>
        
        </div>

        {/* Right Column: Additional Text */}
        <div className="bg-gray-200 text-gray-900 p-8 flex flex-col justify-center items-center md:items-start relative">
          <h3 className="text-2xl font-semibold mb-2">Leading Edge Products & Consumables</h3>
          <p className="text-lg">
            Expand your horizon. Bring your business to the US. Take your business outside the US.
          </p>
      

<Link href="/contact">
  <button className="bg-rose-600 text-slate-50 font-bold py-2 mt-2 px-6 rounded-lg shadow-md hover:bg-rose-700 hover:text-white transition">
    Get Started
  </button>
</Link>

        </div>
      </div>

      {/* Diagonal Divider */}
     
    </section>
  );
};

export default LepcCTAx;
