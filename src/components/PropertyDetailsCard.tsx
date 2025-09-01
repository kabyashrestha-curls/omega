import { FaDollarSign, FaExchangeAlt, FaRulerCombined, FaCity, FaArchive, FaCalendarAlt, FaEye } from 'react-icons/fa';

export interface PropertyDetailsCardProps {
  listing: any;
}

const PropertyDetailsCard: React.FC<PropertyDetailsCardProps> = ({ listing }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md space-y-3 border border-gray-200 text-gray-800">
    
     
      <div className="flex items-center space-x-2 text-lg font-semibold text-green-600">
        <span className="text-sm">Rs.</span>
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
