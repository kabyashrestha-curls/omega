import Link from 'next/link';
import { FaMapMarkerAlt, FaLocationArrow } from 'react-icons/fa';

interface CategorySectionProps {
  category: { name: string; slug: string; icon: JSX.Element } | null;
  address: string;
}

const CategorySection: React.FC<CategorySectionProps> = ({ category, address }) => {
  return (
    <div className="space-y-2 ">
      <p className="flex items-center gap-2 text-sm text-gray-700">
        <Link
          href={`/lists/categories/${category?.slug}`}
          className="flex items-center text-slate-400 hover:text-teal-500"
        >
          <span className="text-sm">{category?.icon}</span>
          <span className="font-medium text-sm ml-2">{category?.name}</span>
        </Link>
      </p>
      <p className="flex items-center gap-2 text-sm text-gray-700 ">
        <FaLocationArrow className="text-lg text-slate-400" />
        <span className="text-sm text-gray-400 ml-1">{address}</span>
      </p>
    </div>
  );
};

export default CategorySection;
