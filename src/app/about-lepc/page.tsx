"use client";

import React from "react";

const AboutUs: React.FC = () => {
  return (
    <section className="bg-slate-50 text-gray-900 py-8 px-4">
      <div className="space-y-8">
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-blue-800">
            LEPC: Your Strategic Partner for Market Expansion and Procurement
          </h1>
          <p className="mt-2 text-base text-gray-700">
            Connecting businesses with new markets, customers, and suppliers for growth.
          </p>
        </div>

        {/* About LEPC */}
        <div className="bg-gray-50 shadow-md rounded-lg p-6">
          <h2 className="text-2xl font-bold text-blue-800 mb-4">About LEPC</h2>
          <p className="text-base">
            LEPC, a Silicon Valley-based company, boasts an extensive network of manufacturers, distributors, and vendors. We specialize in helping businesses expand into new markets, connect with high-potential customers, increase sales revenue, and grow their customer base.
          </p>
          <p className="mt-2 text-base">
            By approaching potential clients and following leads, we ensure businesses can introduce, promote, and sell their products effectively—at no cost. Our mission is to connect the right suppliers with the right customers, providing tailored support for production and manufacturing needs.
          </p>
        </div>

        {/* Our Services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Promotion & Sales Support */}
          <div className="bg-blue-800 text-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-3">Promotion & Sales Support</h3>
            <ul className="list-disc pl-4 space-y-1 text-base">
              <li>Lead follow-up and inside sales operations</li>
              <li>Scheduling meetings and calls with customers</li>
              <li>Cross-selling to current customers</li>
              <li>Customer vetting and on-site visits</li>
              <li>After-sales support</li>
              <li>Representation at exhibitions and trade shows</li>
              <li>Inventory and logistics support</li>
            </ul>
          </div>

          {/* Procurement & Supplier Support */}
          <div className="bg-emerald-600 text-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-3">Procurement & Supplier Support</h3>
            <p className="text-base">
              Finding the right product and supplier can be time-consuming. LEPC simplifies the process by:
            </p>
            <ul className="list-disc pl-4 mt-3 space-y-1 text-base">
              <li>Identifying suppliers that best fit your needs</li>
              <li>Providing multiple supplier options for competitive pricing</li>
              <li>Negotiating the best deals for cost-effectiveness</li>
            </ul>
          </div>
        </div>

        {/* Why Choose LEPC */}
        <div className="bg-gray-50 shadow-md rounded-lg p-6">
          <h2 className="text-2xl font-bold text-blue-800 mb-4">Why Choose LEPC?</h2>
          <p className="text-base">
            Many products that thrive in one market remain unknown outside their service zone. LEPC bridges this gap by expanding market reach and unlocking new revenue sources.
          </p>

          {/* Key Advantages */}
          <div className="mt-4">
            <h3 className="text-xl font-semibold text-gray-900">Key Advantages:</h3>
            <ul className="list-disc pl-4 mt-2 space-y-1 text-base">
              <li>
                <span className="font-bold">ZERO Cost Sales Operations:</span> No upfront sales costs
              </li>
              <li>No business travel, sales-related expenses, or hiring costs</li>
              <li>Risk-free growth – if no results, no cost</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
