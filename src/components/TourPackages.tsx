import Link from "next/link";
import React from "react";
import { FaMapMarkerAlt, FaClock } from 'react-icons/fa';

interface TourPackage {
  id: number;
  name: string;
  description: string;
  price: string;
  duration: string;
  country: string;
  imageUrl: string;
}

const tourPackages: TourPackage[] = [
  {
    id: 1,
    name: "Everest Basecamp Trek",
    description: "Explore the mountains and enjoy thrilling adventures.",
    price: "$1500",
    duration: "12 nights 13 days",
    country: "Nepal",
    imageUrl: "/uploads/everest-hero.jpeg",
  },
  {
    id: 2,
    name: "Cultural Tour of Bhutan",
    description: "Experience the rich culture and traditions of Bhutan.",
    price: "$1200",
    duration: "7 nights 8 days",
    country: "Bhutan",
    imageUrl: "/uploads/Bhutan.jpg",
  },
  {
    id: 3,
    name: "Kathmandu Lumbini Tour",
    description: "Explore the historical and spiritual landmarks of Nepal.",
    price: "$2000",
    duration: "10 nights 11 days",
    country: "Nepal",
    imageUrl: "/uploads/Lumbini.jpg",
  },
  {
    id: 4,
    name: "Historical Tour of Tibet",
    description: "Discover the historical landmarks and rich heritage of Tibet.",
    price: "$1800",
    duration: "8 nights 9 days",
    country: "Tibet",
    imageUrl: "/uploads/Tibet.jpg",
  },
  {
    id: 5,
    name: "Makalu Base Camp Trekking",
    description: "Trek to the base camp of Makalu, one of the highest peaks in the world.",
    price: "$1800",
    duration: "15 nights 16 days",
    country: "Nepal",
    imageUrl: "/uploads/makalu.jpeg",
  },
  {
    id: 6,
    name: "Kathmandu Valley Tour",
    description: "Kathmandu valley tour visit the top sites like Pashupati, Boudha, Swyambhu and more",
    price: "$1800",
    duration: "2 nights 3 days",
    country: "Nepal",
    imageUrl: "/uploads/boudhanath.jpg",
  },
];

export function TourPackages() {
  return (
    <div className="bg-slate-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-emerald-700 mb-8 text-center">Popular Tour Packages</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {tourPackages.map((pkg: TourPackage) => (
            <Link key={pkg.id} href={`/tour-details`}>
              <div className="bg-slate-100 shadow-lg rounded-lg overflow-hidden flex flex-col transform hover:scale-105 transition-transform duration-300">
                <img src={pkg.imageUrl} alt={pkg.name} className="w-full h-60 object-cover" />
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{pkg.name}</h3>
                  <p className="text-gray-600 mb-4 flex-1">{pkg.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex items-center text-gray-600">
                      <FaClock className="mr-1 text-emerald-700" />
                      {pkg.duration}
                    </span>
                    <span className="flex items-center text-gray-600">
                      <FaMapMarkerAlt className="mr-1 text-emerald-700" />
                      {pkg.country}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-gray-900">{pkg.price}</span>
                    <button
                      type="button"
                      className="bg-emerald-700 text-white py-2 px-4 rounded-md hover:bg-emerald-800 transition duration-300 ease-in-out"
                    >
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
