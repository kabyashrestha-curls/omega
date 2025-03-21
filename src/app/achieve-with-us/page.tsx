"use client";

import React from "react";

const GlobalGrowth: React.FC = () => {
  return (
    <section className="bg-slate-50 text-gray-900 py-8 px-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-blue-800">
          Unlock Global Growth with LEPC
        </h1>
        <p className="mt-2 text-base text-gray-700">
          Expand your business globally by tapping into new markets and driving growth.
        </p>
      </div>

      {/* Introduction */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <p className="text-base">
          At <strong>LEPC</strong>, we believe there is always room for growth. Your products hold untapped potential beyond your current market, and we are here to connect you with the right clientele through strategic expansion.
        </p>
        <p className="mt-4 text-base">
          Expanding globally reduces reliance on limited markets and enhances revenue opportunities. By participating in the international market, your company gains stability, visibility, and profitability.
        </p>
      </div>

      {/* Key Benefits */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold text-emerald-600">Why Partner with LEPC?</h2>
        <ul className="mt-4 text-base list-disc list-inside text-gray-700">
          <li className="mb-2">
            ✅ <strong>Expand Your Customer Base</strong> – Make your product accessible to a wider audience, increasing sales opportunities.
          </li>
          <li className="mb-2">
            ✅ <strong>Inspire and Engage Your Team</strong> – Engaging with a global clientele fosters innovation and a customer-centric approach.
          </li>
          <li className="mb-2">
            ✅ <strong>Boost Brand Visibility</strong> – Expanding into new markets strengthens your brand presence and credibility worldwide.
          </li>
          <li className="mb-2">
            ✅ <strong>Increase Revenue Potential</strong> – More customers mean more sales. Expanding your reach enhances conversion rates and profitability.
          </li>
          <li className="mb-2">
            ✅ <strong>Achieve Exponential Growth</strong> – Scaling from 1,000 local prospects to 1 million global prospects exponentially increases revenue.
          </li>
          <li className="mb-2">
            ✅ <strong>Discover New Clientele and Revenue Streams</strong> – Tap into previously unreachable demographics using local market insights.
          </li>
          <li className="mb-2">
            ✅ <strong>Enhance Business Stability</strong> – Market trends constantly evolve, ensuring continued product relevance across regions.
          </li>
        </ul>
      </div>

      {/* Call to Action */}
      <div className="bg-blue-800 text-white p-6 rounded-lg shadow-md text-center">
        <h2 className="text-xl font-bold">Achieve Global Success with LEPC</h2>
        <p className="mt-4 text-base">
          At LEPC, our goal is to drive your company’s growth for a win-win outcome. Let’s take your business global—together.
        </p>
        <p className="mt-6 text-base font-semibold">Ready to unlock your global potential?</p>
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

export default GlobalGrowth;
