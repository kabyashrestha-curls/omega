"use client";

import { useEffect, useState } from "react";
import axios from "axios";

interface Property {
    id: number;
    title: string;
    price: number;
    location: string;
    images?: string[];
    slug: string;
}

export default function PropertiesList() {
    const [properties, setProperties] = useState<Property[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const res = await axios.get("/api/get-latest-properties?limit=20");
                setProperties(res.data); // Already limited and sorted
            } catch (err) {
                console.error("Error loading properties:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProperties();
    }, []);

    if (loading) return <p className="text-center py-8">Loading properties...</p>;
    if (properties.length === 0) return <p className="text-center py-8">No properties found.</p>;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-8">
            {properties.map((property) => (
                <div key={property.id} className="bg-white rounded-xl shadow-md p-4 border border-gray-200 hover:shadow-lg transition-all">
                    <img
                        src={property.images && property.images.length > 0 ? property.images[0] : "/uploads/default-project-image.jpg"}
                        alt={property.title}
                        className="w-full h-40 object-cover rounded mb-3"
                    />
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{property.title}</h3>
                    <p className="text-gray-500 text-xs mb-1">{property.location}</p>
                    <p className="text-lime-700 font-bold text-sm mb-2">Rs. {property.price}</p>
                    <a href={`/properties/${property.slug}`} className="inline-block mt-2 text-blue-600 hover:underline text-sm font-medium">View Details</a>
                </div>
            ))}
        </div>
    );
}
