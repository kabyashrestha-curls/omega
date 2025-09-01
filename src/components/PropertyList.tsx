import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const PropertyList: React.FC = () => {
  const [properties, setProperties] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    fetchProperties();
  }, [page]);

  const fetchProperties = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axios.get('/api/properties', {
        params: { page },
      });
      setProperties((prev) => [...prev, ...response.data.properties]);
    } catch (error) {
      console.error('Error fetching properties:', error);
    }
    setLoading(false);
  };

  const lastPropertyRef = (node: HTMLDivElement | null) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 1.0 }
    );
    if (node) observer.current.observe(node);
  };

  return (
    <section className="mt-10 px-4 max-w-6xl mx-auto">
      <h2 className="text-xl text-center font-bold mb-6">Explore Properties</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {properties.map((property, index) => (
          <div
            key={property.id}
            ref={index === properties.length - 1 ? lastPropertyRef : null}
            className="border rounded-lg p-4 bg-white shadow"
          >
            <img src={property.images[0]} alt={property.title} className="w-full h-48 object-cover rounded-md" />
            <h3 className="text-lg font-semibold mt-2">{property.title}</h3>
            <p className="text-sm text-gray-600">{property.location}</p>
            <p className="text-yellow-500 font-semibold mt-1">Rs. {property.price}</p>
          </div>
        ))}
      </div>
      <div className="pb-10"></div>
    </section>
  );
};

export default PropertyList;
