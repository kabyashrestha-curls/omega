import Link from 'next/link';
import { FaMapMarkerAlt, FaLocationArrow } from 'react-icons/fa';

interface CategorySectionProps {
  category: { name: string; slug: string; icon: JSX.Element } | null;
 
}

const CategorySection: React.FC<CategorySectionProps> = ({ category }) => {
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
      
    </div>
  );
};

export default CategorySection;
