"use client";

const ProductsAndServices = () => {
  return (
    <div className="p-8">
     
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Products Section */}
        <div>
          <h3 className="text-xl font-semibold text-blue-800 mb-4">Our Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Product 1 */}
            <div className="bg-white p-6 border rounded-lg shadow-md">
              <h4 className="font-semibold text-lg text-blue-800">Product 1</h4>
              <p className="text-sm text-gray-600">Description of product 1.</p>
            </div>
            {/* Product 2 */}
            <div className="bg-white p-6 border rounded-lg shadow-md">
              <h4 className="font-semibold text-lg text-blue-800">Product 2</h4>
              <p className="text-sm text-gray-600">Description of product 2.</p>
            </div>
            {/* Product 3 */}
            <div className="bg-white p-6 border rounded-lg shadow-md">
              <h4 className="font-semibold text-lg text-blue-800">Product 3</h4>
              <p className="text-sm text-gray-600">Description of product 3.</p>
            </div>
            {/* Add more products here */}
          </div>
        </div>

        {/* Services Section */}
        <div>
          <h3 className="text-xl font-semibold text-blue-800 mb-4">Our Services</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service 1 */}
            <div className="bg-white p-6 border rounded-lg shadow-md">
              <h4 className="font-semibold text-lg text-blue-800">Service 1</h4>
              <p className="text-sm text-gray-600">Description of service 1.</p>
            </div>
            {/* Service 2 */}
            <div className="bg-white p-6 border rounded-lg shadow-md">
              <h4 className="font-semibold text-lg text-blue-800">Service 2</h4>
              <p className="text-sm text-gray-600">Description of service 2.</p>
            </div>
            {/* Service 3 */}
            <div className="bg-white p-6 border rounded-lg shadow-md">
              <h4 className="font-semibold text-lg text-blue-800">Service 3</h4>
              <p className="text-sm text-gray-600">Description of service 3.</p>
            </div>
            {/* Add more services here */}
          </div>
        </div>
      </div>

    </div>
  );
};

export default ProductsAndServices;
