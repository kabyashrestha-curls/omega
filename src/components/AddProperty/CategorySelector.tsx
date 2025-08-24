// components/List/AddList/CategorySelector.tsx
import React from 'react';

interface CategorySelectorProps {
  existingCategories: { id: number; name: string; slug: string }[];
  category: string;
  setCategory: (category: string) => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ existingCategories, category, setCategory }) => {
  return (
    <div>
      <label htmlFor="category" className="block text-lg font-medium mb-2 text-gray-700">
        Select Category <span className="text-red-500">*</span>
      </label>
      <select
        id="category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="block w-full mt-1 p-2 border border-gray-300 rounded-md"
        required
      >
        <option value="" disabled>Select a category</option>
        {existingCategories.map((cat) => (
          <option key={cat.id} value={cat.slug}>
            {cat.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategorySelector;
