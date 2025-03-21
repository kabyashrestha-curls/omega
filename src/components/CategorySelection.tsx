import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface CategorySelectionProps {
  selectedCategory: string; // Store the slug as a string
  setSelectedCategory: (categorySlug: string) => void; // Accept slug for category selection
}

const CategorySelection: React.FC<{
  categories: Category[];
  selectedCategory: string;
  setSelectedCategory: React.Dispatch<React.SetStateAction<string>>;
}> = ({ categories, selectedCategory, setSelectedCategory }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">
        Category <span className="text-red-500">*</span> {/* Red asterisk */}
      </h3>
      <select
        value={selectedCategory} // This binds the selected value
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="border rounded p-2 w-full"
        required // Mark the field as required
      >
        <option value="">Select Category</option> {/* Optional: Default empty option */}
        {categories.map((category) => (
          <option key={category.id} value={category.slug}>
            {category.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategorySelection;
