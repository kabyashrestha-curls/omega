"use client";

import Link from "next/link";

const products = [
  {
    slug: "luxury-family-home",
    title: "Luxury Family Home",
    image: "/images/product1.jpg",
    price: "$1200/mo",
    location: "Kathmandu",
    beds: 4,
    baths: 3,
    area: "2500 sqft",
  },
  {
    slug: "sohva-apartments",
    title: "Sohva Apartments",
    image: "/images/product2.jpg",
    price: "$999/mo",
    location: "Lalitpur",
    beds: 3,
    baths: 2,
    area: "1800 sqft",
  },
  {
    slug: "axis-apartment",
    title: "Axis Apartment",
    image: "/images/product3.jpg",
    price: "$850/mo",
    location: "Bhaktapur",
    beds: 2,
    baths: 2,
    area: "1200 sqft",
  },
  {
    slug: "gorgeous-villa-bay",
    title: "Gorgeous Villa Bay",
    image: "/images/product4.jpg",
    price: "$4000",
    location: "Pokhara",
    beds: 5,
    baths: 4,
    area: "3500 sqft",
  },
];

export default function ProductsListPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-center mb-2">Discover Our Featured Products</h2>
      <p className="text-center text-gray-500 mb-8">
        Build with confidence using premium materials designed for durability, efficiency, and aesthetic appeal. Quality that stands the test of time.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.slug}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-1">{product.title}</h3>
              <p className="text-gray-500 text-sm mb-2">{product.location}</p>
              <div className="flex items-center text-gray-600 text-xs mb-2 gap-4">
                <span>🛏 {product.beds} Beds</span>
                <span>🛁 {product.baths} Baths</span>
                <span>📐 {product.area}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-blue-600 font-bold">{product.price}</span>
                <form
                  className="flex items-center gap-2"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const quantity = Number(e.currentTarget.quantity.value) || 1;
                    // TODO: Replace with real userId from auth context
                    const userId = 1;
                    await fetch('/api/add-to-cart', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ userId, productId: product.slug, quantity }),
                    });
                    alert('Added to cart!');
                  }}
                >
                  <input
                    type="number"
                    name="quantity"
                    min={1}
                    defaultValue={1}
                    className="border rounded px-2 py-1 w-16"
                  />
                  <button
                    type="submit"
                    className="text-sm text-white bg-blue-600 px-3 py-1 rounded hover:bg-blue-700 transition"
                  >
                    Buy
                  </button>
                </form>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
