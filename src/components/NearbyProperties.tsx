import React from 'react';
import {
  FaUtensils,
  FaShoppingBag,
  FaBed,
  FaCar,
  FaHiking,
  FaBell,
  FaBox,
  FaSun,
} from 'react-icons/fa';
import Link from 'next/link';
import Image from 'next/image';

interface NearbyListing {
  id: number;
  title: string;
  address: string;
  distance?: number;
  images: string[];
  category: string;
  description: string;
  slug: string;
}

interface NearbyListingsProps {
  listings: NearbyListing[];
}

const categories = [
  { id: 12, name: 'Restaurants', slug: 'restaurants', icon: <FaUtensils /> },
  { id: 13, name: 'Shopping', slug: 'shopping', icon: <FaShoppingBag /> },
  { id: 16, name: 'Accommodation', slug: 'accommodation', icon: <FaBed /> },
  { id: 24, name: 'Transportation', slug: 'transportation', icon: <FaCar /> },
  { id: 32, name: 'Activities', slug: 'activities', icon: <FaHiking /> },
  { id: 33, name: 'Events', slug: 'events', icon: <FaBell /> },
  { id: 35, name: 'Misc', slug: 'misc', icon: <FaBox /> },
  { id: 37, name: 'Attractions', slug: 'attractions', icon: <FaSun /> },
];

const getCategory = (slug: string) => categories.find((cat) => cat.slug === slug);

const NearbyListings: React.FC<NearbyListingsProps> = ({ listings }) => {
  return (
    <div className="mt-6">
      <h3 className="text-xl mb-4">Properties Nearby</h3>
      {listings.length > 0 ? (
        <ul className="space-y-2">
          {listings.map((nearby) => {
            const category = getCategory(nearby.category);
            const imageUrl = nearby.images[0];

            return (
              <Link href={`/properties/${nearby.slug}`} key={nearby.id}>
                <li className="bg-slate-800 p-2 mb-2 rounded transition-transform transform hover:bg-slate-600 hover:scale-105 hover:shadow-lg">
                  <div className="flex items-center gap-3">
                    {imageUrl ? (
                     
           <div className="relative w-24 h-24">
  <Image
    src={imageUrl}
    alt={nearby.title}
    layout="fill"
    objectFit="cover"
    className="rounded-lg"
  />
</div>


                   
                    ) : (
                      <div className="w-24 h-24 bg-gray-400 rounded-lg" />
                    )}
                    <div>
                      <h4 className="text-lg text-slate-200">{nearby.title}</h4>
                      <p className="text-sm text-slate-400">
                        Distance: {nearby.distance?.toFixed(2)} km
                      </p>
                      {category && (
                        <p className="flex items-center gap-2 text-sm text-slate-400 mt-2">
                          <span>{category.icon}</span>
                          <span>{category.name}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              </Link>
            );
          })}
        </ul>
      ) : (
        <p className="text-slate-300">No nearby properties found.</p>
      )}
    </div>
  );
};

export default NearbyListings;
