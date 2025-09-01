"use client";

import { useEffect, useState } from "react";
import {
  FaDollarSign,
  FaExchangeAlt,
  FaRulerCombined,
  FaCity,
  FaArchive,
  FaCalendarAlt,
  FaEye,
} from "react-icons/fa";

export interface PropertyDetailsCardProps {
  listing: any;
}

const PropertyDetailsCard: React.FC<PropertyDetailsCardProps> = ({ listing }) => {
  const [views, setViews] = useState<number>(listing.views || 0);

  // Format price always in Rs.
  const formatPrice = (price: any) => {
    if (typeof price === "number") {
      return "Rs. " + new Intl.NumberFormat("en-IN").format(price);
    }
    if (typeof price === "string" && !price.startsWith("Rs")) {
      return "Rs. " + price;
    }
    return price;
  };

  // Increment views when component loads
  useEffect(() => {
    const incrementViews = async () => {
      try {
        // 🔹 Call your API to increment view count in DB
        const res = await fetch(`/api/properties/${listing.id}/increment-views`, {
          method: "POST",
        });
        const data = await res.json();
        if (data.views !== undefined) {
          setViews(data.views);
        }
      } catch (error) {
        console.error("Failed to update views", error);
      }
    };

    incrementViews();
  }, [listing.id]);

  return (
    <div className="bg-white p-4 rounded-lg shadow-md space-y-3 border border-gray-200 text-gray-800">
      {/* Price */}
      {listing.price && (
        <div className="flex items-center space-x-2 text-lg font-semibold text-green-600">
          <FaDollarSign className="text-green-600" />
          <span>{formatPrice(listing.price)}</span>
        </div>
      )}

      {/* Transaction type */}
      {listing.transaction_type && (
        <div className="flex items-center space-x-2">
          <FaExchangeAlt className="text-gray-500" />
          <span>Transaction: {listing.transaction_type}</span>
        </div>
      )}

      {/* Area */}
      {listing.area && (
        <div className="flex items-center space-x-2">
          <FaRulerCombined className="text-gray-500" />
          <span>Area: {listing.area} sq mt</span>
        </div>
      )}

      {/* Property type */}
      {listing.property_type && (
        <div className="flex items-center space-x-2">
          <FaCity className="text-gray-500" />
          <span>Type: {listing.property_type}</span>
        </div>
      )}

      {/* Category */}
      {listing.category && (
        <div className="flex items-center space-x-2">
          <FaArchive className="text-gray-500" />
          <span>Category: {listing.category}</span>
        </div>
      )}

      {/* Last updated */}
      {listing.updated_at && (
        <div className="flex items-center space-x-2 text-gray-500 text-sm">
          <FaCalendarAlt />
          <span>
            Last updated:{" "}
            {new Date(listing.updated_at).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>
      )}

      {/* Views */}
      <div className="flex items-center space-x-2 text-gray-600">
        <FaEye />
        <span>{views} views</span>
      </div>
    </div>
  );
};

export default PropertyDetailsCard;
