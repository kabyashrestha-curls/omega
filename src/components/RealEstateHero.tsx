import React from 'react';

const RealEstateHero: React.FC = () => {
  return (
    <section className="relative bg-gray-800 text-white h-[400px] flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-60" style={{ backgroundImage: 'url(/path-to-your-image.jpg)' }}></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 md:px-12">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
          Find Your Dream Property
        </h1>
        <p className="text-lg sm:text-xl mb-6">
          Discover exclusive homes, apartments, and commercial properties for sale or lease.
        </p>

        {/* Call to Action */}
        <div className="flex justify-center space-x-4">
          <a
            href="/add-property"
            className="px-8 py-3 text-lg font-semibold text-gray-800 bg-yellow-400 hover:bg-yellow-500 rounded-lg shadow-lg transition duration-300"
          >
            Add Property for Sale
          </a>
          <a
            href="/add-property"
            className="px-8 py-3 text-lg font-semibold text-gray-800 bg-blue-500 hover:bg-blue-600 rounded-lg shadow-lg transition duration-300"
          >
            Add Property for Lease
          </a>
        </div>
      </div>
    </section>
  );
};

export default RealEstateHero;
