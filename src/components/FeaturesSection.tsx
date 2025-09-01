// components/FeaturesSection.tsx
import { FaClock, FaDollarSign, FaMountain } from 'react-icons/fa';

interface FeaturesSectionProps {
  duration?: string;
  price?: string;
  maxElevation?: string;
}

const FeaturesSection: React.FC<FeaturesSectionProps> = ({ duration, price, maxElevation }) => (
  <div className="mb-4">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 shadow-outer p-6 rounded-lg">
      <div className="flex items-center">
        <FaClock className="h-6 w-6 text-blue-600 mr-2" />
        <span><strong>Duration:</strong> {duration || 'To be added'}</span>
      </div>
      <div className="flex items-center">
        <span className="h-6 w-6 text-green-600 mr-2 text-sm font-bold">Rs.</span>
        <span><strong>Price:</strong> {price || 'To be added'}</span>
      </div>
      <div className="flex items-center">
        <FaMountain className="h-6 w-6 text-purple-600 mr-2" />
        <span><strong>Max Elevation:</strong> {maxElevation || 'To be added'}</span>
      </div>
    </div>
  </div>
);

export default FeaturesSection;
