"use client";

import React from "react";

const ProcurementPartner: React.FC = () => {
  return (
    <section className="bg-slate-50 text-gray-900 py-8 px-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-blue-800">
          Streamline Your Procurement Process with LEPC
        </h1>
        <p className="mt-2 text-base text-gray-700">
          Simplifying procurement with access to trusted suppliers and competitive pricing.
        </p>
      </div>

      {/* Introduction */}
      <div className="bg-gray-50 p-6 rounded-lg shadow-md mb-8">
        <p className="text-base">
          The search for the right products and reliable suppliers can be time-consuming and resource-intensive for any business. 
          At LEPC, we simplify and optimize your procurement process by acting as your dedicated sourcing partner, giving 
          you access to an extensive network of trusted suppliers.
        </p>
        <p className="mt-4 text-base">
          By partnering with LEPC, you take control of your procurement strategy while leveraging our expertise and industry 
          connections to secure the most competitive pricing and highest-quality products.
        </p>
      </div>

      {/* Key Benefits */}
      <div className="bg-gray-50 p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold text-emerald-600">What We Offer</h2>
        <ul className="mt-4 text-base list-disc list-inside text-gray-700">
          <li className="mb-2">
            ✅ <strong>Save Time & Resources</strong> – Eliminate the hassle of supplier research and negotiations.
          </li>
          <li className="mb-2">
            ✅ <strong>Access a Wide Supplier Network</strong> – Get connected to multiple vetted vendors who match your exact needs.
          </li>
          <li className="mb-2">
            ✅ <strong>Compare & Choose the Best Deals</strong> – Gain the flexibility to select from multiple options, ensuring the best balance of cost, quality, and reliability.
          </li>
          <li className="mb-2">
            ✅ <strong>Enhance Procurement Efficiency</strong> – Optimize your supply chain with a streamlined sourcing process.
          </li>
        </ul>
      </div>

      {/* How We Support */}
      <div className="bg-gray-50 p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold text-emerald-600">How We Support You</h2>
        <ul className="mt-4 text-base list-disc list-inside text-gray-700">
          <li className="mb-2">
            ✅ <strong>Supplier Selection</strong> – Play a key role in finding and vetting potential suppliers based on quality, price, delivery time, and other relevant factors.
          </li>
          <li className="mb-2">
            ✅ <strong>Contract Negotiation</strong> – Negotiate contract terms and conditions to secure the best possible price and terms for our customers.
          </li>
          <li className="mb-2">
            ✅ <strong>Relationship Management</strong> – Build and maintain strong relationships with suppliers to ensure consistent quality and timely delivery.
          </li>
          <li className="mb-2">
            ✅ <strong>Cost Optimization</strong> – Actively seek ways to reduce costs through supplier consolidation, price negotiations, and identifying cost-saving opportunities.
          </li>
        </ul>
      </div>

      {/* Call to Action */}
      <div className="bg-blue-800 text-white p-6 rounded-lg shadow-md text-center">
        <h2 className="text-xl font-bold">Partner with LEPC for Procurement Success</h2>
        <p className="mt-4 text-base">
          We work closely with you to identify, evaluate, and select suppliers while also managing the procurement process 
          to ensure the best value for your needs.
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

export default ProcurementPartner;
