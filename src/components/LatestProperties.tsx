"use client";

import React, { useEffect, useState } from "react";
import { FaTag, FaRulerCombined, FaHome, FaExchangeAlt } from "react-icons/fa";
import Link from "next/link"; // ✅ Import Next.js Link

interface Property {
  id: number;
  title: string;
  description: string;
  price: string;
  location: string;
  images: string[];
  category: string;
  transaction_type: string;
  property_type: string;
  area: string;
  slug: string;
}

export default function LatestProperties() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProperties() {
      try {
        const res = await fetch("/api/get-latest-properties?limit=8");
        const data = await res.json();
        setProperties(data);
      } catch (error) {
        console.error("Error fetching properties:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProperties();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 text-lg animate-pulse">
          Loading latest properties...
        </p>
      </div>
    );
  }

  return (
    <div className=" bg-stone-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-xl font-bold text-slate-800 mb-8 text-center">
          Latest Properties
        </h2>
        {properties.length === 0 ? (
          <p className="text-center text-gray-500">No properties found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {properties.map((property) => (
              <Link
                key={property.id}
                href={`/properties/${property.slug}`} // ✅ Dynamic link
                className="relative backdrop-blur-md bg-white/60 border border-slate-200 shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all block"
              >
                {/* Image */}
                <img
                  src={property.images?.[0] || "/placeholder.jpg"}
                  alt={property.title}
                  className="w-full h-44 object-cover"
                />

                {/* Content */}
                <div className="p-4 flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-slate-800 line-clamp-1">
                    {property.title}
                  </h3>

                  <p className="text-sm text-gray-600 line-clamp-2">
                    {property.description.replace(/<[^>]+>/g, "")}
                  </p>

                  <p className="text-xl font-bold text-slate-900 mt-1">
                    Rs. {Number(property.price).toLocaleString()}
                  </p>

                  {/* Icons Row */}
                  <div className="grid grid-cols-2 gap-3 mt-3 text-xs text-slate-700">
                    <div className="flex items-center gap-1">
                      <FaExchangeAlt className="text-slate-500" />{" "}
                      {property.transaction_type}
                    </div>
                    <div className="flex items-center gap-1">
                      <FaTag className="text-slate-500" /> {property.category}
                    </div>
                    <div className="flex items-center gap-1">
                      <FaHome className="text-slate-500" />{" "}
                      {property.property_type}
                    </div>
                    <div className="flex items-center gap-1">
                      <FaRulerCombined className="text-slate-500" />{" "}
                      {property.area} m²
                    </div>
                  </div>

                  <p className="text-[11px] text-gray-400 mt-2 truncate">
                    {property.location}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
