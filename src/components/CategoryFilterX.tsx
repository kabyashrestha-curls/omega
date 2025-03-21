import React, { useEffect, useState } from 'react';
import { FaBed, FaHiking, FaTree, FaBox, FaMountain, FaShoppingBag } from 'react-icons/fa';

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface CategoryFilterProps {
  onCategoryChange: (categories: string[]) => void;
  onElevationChange: (elevation: number) => void;
  style?: React.CSSProperties; // Optional  prop
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ onCategoryChange, onElevationChange, style }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['attractions']); // Default 'attractions'
  const [elevation, setElevation] = useState<number>(1);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/get-categories');
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  const handleCategoryChange = (slug: string) => {
    setSelectedCategories((prev) => {
      const updatedCategories = prev.includes(slug)
        ? prev.filter((category) => category !== slug)
        : [...prev, slug];
      onCategoryChange(updatedCategories);
      return updatedCategories;
    });
  };

  const iconMap: Record<string, React.ComponentType<any>> = {
    attraction: FaTree,
   
    destination: FaHiking,
    mountain: FaMountain,
    misc: FaBox,


    
  };

  return (
    <div
      style={style}
      className="flex flex-col  items-center justify-between gap-4 p-4 bg-slate-700 "
    >
      {/* Category Filters */}
      <div className="flex gap-4 flex-wrap justify-center sm:justify-start">
        {categories.map((category) => {
          const Icon = iconMap[category.slug] || FaBox;
          const isActive = selectedCategories.includes(category.slug);

          return (
            <div
              key={category.id}
              onClick={() => handleCategoryChange(category.slug)}
              className={`flex flex-col items-center cursor-pointer p-2 rounded-lg transition duration-200 
                          ${isActive ? 'bg-gray-200' : 'bg-stone-100'} 
                          transform hover:scale-110`}
            >
              <Icon size={24} color={isActive ? 'blue' : 'gray'} />
              <span className="text-xs mt-1">{category.name}</span>
            </div>
          );
        })}
        {/* Elevation Slider */}
      <div className="flex flex-col items-center">
        <label htmlFor="elevation-range" className="text-xs text-slate-200">Elevation</label>
        <input
          id="elevation-range"
          type="range"
          min="1"
          max="8000"
          step="100" // Adding a step for smoother control
          value={elevation}
          onChange={(e) => {
            const newElevation = Number(e.target.value);
            if (!isNaN(newElevation)) {
              setElevation(newElevation);
              onElevationChange(newElevation); // Trigger callback with updated value
            }
          }}
          className="w-24 mt-1"
        />
        <p className="text-xs mt-1 text-slate-200">{`${elevation.toLocaleString()} m above`}</p>
      </div>
      </div>

      
    </div>
  );
};

export default CategoryFilter;
