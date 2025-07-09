'use client';

import Link from 'next/link';
import {
  FaCamera,
  FaVideo,
  FaCubes,
  FaMapMarkedAlt,
  FaRegFileAlt,
} from 'react-icons/fa';

export default function PropertyReviewCTA() {
  return (
    <section className="max-w-full   bg-stone-300">
      <div className="bg-slate-700 text-white  p-8 sm:p-10 relative overflow-hidden border border-lime-500/20">
        <div className=" " />
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Left content */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold mb-2">
              Want a Professional Property Review?
            </h2>
            <p className="text-gray-300 text-sm sm:text-base">
              We offer premium services like photography, drone videography, 3D modeling,
              simulations & land surveying.
            </p>
          </div>

          {/* Features icons */}
          <div className="flex flex-wrap items-center gap-5 text-sm text-gray-200">
            <span className="flex items-center gap-2"><FaCamera /> Photo</span>
            <span className="flex items-center gap-2"><FaVideo /> Drone</span>
            <span className="flex items-center gap-2"><FaCubes /> 3D</span>
            <span className="flex items-center gap-2"><FaMapMarkedAlt /> Survey</span>
            <span className="flex items-center gap-2"><FaRegFileAlt /> Report</span>
          </div>

          {/* CTA Button */}
          <div>
          <Link href="/contact">
  <span className="inline-block bg-lime-600 hover:bg-lime-700 text-white font-semibold text-sm px-6 py-3 rounded-lg transition shadow">
    Contact
  </span>
</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
