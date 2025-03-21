"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import OpenLayersMap from "@/components/OpenLayerMapsMulti";

interface Activation {
  id: number;
  country_name: string | null;
  address: string;
  coordinates: {
    x: number;
    y: number;
  };
  image_urls: string[];
  description: string;
  title: string;
  activation_date: string;
  operator_call_sign: string | null;
  dxcc_entity_id: number | null;
  band_frequencies: string[];
  contact_count: number;
  logbook_url: string | null;
  created_at: string;
  updated_at: string;
  slug: string;
  operator_callsign: string;
  dxcc_entity: string;
  elevation: string | null;
  user_id: number;
  end_date: string;
}

const ActivationsList: React.FC = () => {
  const [activations, setActivations] = useState<Activation[]>([]);

  useEffect(() => {
    const fetchActivations = async () => {
      try {
        const response = await fetch("/api/get-all-activations");
        const data = await response.json();
        // Sort activations by activation date (newest first)
        const sortedActivations = data.sort(
          (a: Activation, b: Activation) =>
            new Date(b.activation_date).getTime() - new Date(a.activation_date).getTime()
        );
        setActivations(sortedActivations);
      } catch (error) {
        console.error("Error fetching activations:", error);
      }
    };
    fetchActivations();
  }, []);

  const limitDescription = (description: string, wordLimit: number) => {
    const words = description.split(" ");
    return words.length > wordLimit
      ? words.slice(0, wordLimit).join(" ") + "..."
      : description;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">DX Activations</h1>

      {/* Single Map at the Top */}
      <div className="mb-8 h-96">
        <OpenLayersMap
          markers={activations.map((activation) => ({
            latitude: activation.coordinates.y,
            longitude: activation.coordinates.x,
            title: activation.title,
            slug: activation.slug,
          }))}
        />
      </div>

      {/* List of Activations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {activations.length === 0 ? (
          <p className="text-center text-gray-600">No activations available.</p>
        ) : (
          activations.map((activation) => (
            <Link
              href={`/activation/${activation.slug}`}
              key={activation.id}
              className="group block border rounded-lg shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105"
            >
              {/* Activation Card */}
              <div>
                {/* Full-width Image */}
                <img
                  src={activation.image_urls[0]}
                  alt={activation.title}
                  className="w-full h-48 object-cover"
                />

                {/* Details */}
                <div className="p-4">
                  <h2 className="text-xl font-semibold text-blue-500 group-hover:underline">
                    {activation.title}
                  </h2>
                  <p className="text-gray-700 mt-2">
                    <span dangerouslySetInnerHTML={{ __html: limitDescription(activation.description, 20) }} />
                  </p>
                  <p className="text-gray-800 font-semibold mt-4">
                    Activation Date: {new Date(activation.activation_date).toLocaleDateString()}
                  </p>
                  <p className="text-gray-600">
                    End Date: {new Date(activation.end_date).toLocaleDateString()}
                  </p>
                  <p className="text-gray-500 mt-4">{activation.address}</p>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default ActivationsList;
