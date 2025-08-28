import { FaDollarSign, FaExchangeAlt, FaRulerCombined, FaCity, FaArchive, FaCalendarAlt, FaEye } from 'react-icons/fa';

export interface PropertyDetailsCardProps {
  listing: any;
}

const PropertyDetailsCard: React.FC<PropertyDetailsCardProps> = ({ listing }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md space-y-3 border border-gray-200 text-gray-800">
      {/* Eye icon and view count */}
      <div className="flex flex-col items-center mb-2">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 shadow">
          <FaEye className="text-blue-500 text-2xl" />
        </div>
        <span className="mt-1 text-sm font-medium text-gray-700">{listing.views ?? 0} views</span>
      </div>
      <div className="flex items-center space-x-2 text-lg font-semibold text-green-600">
        <FaDollarSign />
        <span>Rs. {listing.price}</span>
      </div>

      <div className="flex items-center space-x-2">
        <FaExchangeAlt /> Transaction: {listing.transaction_type}
      </div>

      {listing.area && (
        <div className="flex items-center space-x-2">
          <FaRulerCombined /> Area: {listing.area} sq mt
        </div>
      )}

      {listing.property_type && (
        <div className="flex items-center space-x-2">
          <FaCity /> Type: {listing.property_type}
        </div>
      )}

      {listing.category && (
        <div className="flex items-center space-x-2">
          <FaArchive /> Category: {listing.category}
        </div>
      )}

      {listing.updated_at && (
        <div className="flex items-center space-x-2 text-gray-500 text-sm">
          <FaCalendarAlt /> Last updated: {new Date(listing.updated_at).toLocaleDateString()}
        </div>
      )}
    </div>
  );
};

export default PropertyDetailsCard;
