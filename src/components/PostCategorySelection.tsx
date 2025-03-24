import React from "react";

// Define the Category type for props
interface Category {
  id: string;
  name: string;
}

interface PostCategorySelectionProps {
  categories: Category[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

const PostCategorySelection: React.FC<PostCategorySelectionProps> = ({
  categories,
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <div className="space-y-2">
      <label htmlFor="category" className="text-lg text-gray-600 font-medium">
        Category
      </label>
      <input
        type="text"
        id="category"
        list="categories"
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="w-full px-3 py-2 border rounded-lg"
        placeholder="Type or select a category"
      />
      <datalist id="categories">
        {categories.map((category) => (
          <option key={category.id} value={category.name} />
        ))}
      </datalist>
    </div>
  );
};

export default PostCategorySelection;
