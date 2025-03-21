"use client";

import React from "react";

const ExtendedSalesPartner: React.FC = () => {
  return (
    <section className="bg-slate-50 text-gray-900 py-8 px-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-blue-800">Expand Your Market Reach with LEPC</h1>
        <p className="mt-2 text-base text-gray-700">
          Unlock new revenue opportunities beyond your current service zones.
        </p>
      </div>

      {/* Introduction */}
      <div className="bg-gray-50 p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold text-emerald-600">Why Expand with LEPC?</h2>
        <p className="mt-4 text-base">
          Many products that are highly successful in one region remain unknown or underutilized in other markets. 
          Whether you offer an exclusive, niche product or a widely available off-the-shelf solution, we believe there 
          is untapped demand waiting to be explored.
        </p>
        <p className="mt-4 text-base">
          Our team specializes in helping businesses enter and grow in the U.S. market, providing strategic support 
          across the entire sales lifecycle.
        </p>
      </div>

      {/* Key Services */}
      <div className="bg-gray-50 p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold text-emerald-600">How We Help You Grow</h2>
        <ul className="mt-4 text-base list-disc list-inside text-gray-700">
          <li className="mb-2">
            ✅ <strong>Identify the Right Market & Clientele</strong> – Ensuring your product reaches its ideal audience.
          </li>
          <li className="mb-2">
            ✅ <strong>Facilitate Market Entry</strong> – Navigating regulatory, logistical, and operational challenges.
          </li>
          <li className="mb-2">
            ✅ <strong>Optimize Distribution Channels</strong> – Leveraging our network to deliver your product efficiently.
          </li>
          <li className="mb-2">
            ✅ <strong>Drive Sales Growth</strong> – Implementing effective strategies to maximize revenue.
          </li>
          <li className="mb-2">
            ✅ <strong>Provide After-Sales Support</strong> – Enhancing customer satisfaction and brand loyalty.
          </li>
        </ul>
      </div>

      {/* Call to Action */}
      <div className="bg-blue-800 text-white p-6 rounded-lg shadow-md text-center">
        <h2 className="text-xl font-bold">Partner with LEPC</h2>
        <p className="mt-4 text-base">
          By partnering with LEPC, you gain access to a proven framework for expanding into new markets with minimal risk.  
          Whether you're looking to enter the USA or diversify your revenue streams, our expertise ensures a seamless transition 
          from market entry to sustained success.
        </p>
        <p className="mt-6 text-base font-semibold">Let’s connect and explore how we can grow your business together!</p>
        <a
          href="/contact"
          className="mt-6 inline-block bg-white text-blue-700 font-bold py-3 px-8 rounded-lg shadow-md hover:bg-gray-200 transition"
        >
          Contact Us
        </a>
      </div>
    </section>
  );
};

export default ExtendedSalesPartner;
