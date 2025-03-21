"use client";
import React, { useState, useEffect } from 'react';
import * as Icons from 'react-icons/fa'; // Import all Font Awesome icons
import { ToastContainer, toast } from 'react-toastify'; // Import toast components
import 'react-toastify/dist/ReactToastify.css'; // Import toast CSS

interface Category {
  id: number;           // Adjust according to your schema
  name: string;
  slug: string;
  icon: string;
  created_at: string;   // Optional: include if needed
}

const AddCategoryForm = () => {
  const [name, setName] = useState('');
  const [iconName, setIconName] = useState('FaBeer'); // Default to a valid icon name
  const [categories, setCategories] = useState<Category[]>([]); // State for existing categories
  const [editingCategory, setEditingCategory] = useState<Category | null>(null); // State for editing category

  // Generate slug whenever the name changes
  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/[^\w-]+/g, ''); // Remove special characters
  };

  // Fetch existing categories from the API
  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories/get'); // Adjusted to match your existing endpoint
      if (res.ok) {
        const data: Category[] = await res.json(); // Specify the expected type here
        setCategories(data); // Set the categories state with the fetched data
      } else {
        toast.error('Failed to load categories.');
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      toast.error('An error occurred while fetching categories.');
    }
  };

  // Fetch categories on component mount
  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = generateSlug(name); // Generate slug from the name

    try {
      const res = await fetch('/api/categories/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, slug, icon: iconName }), // Use the entered icon name
      });
      if (res.ok) {
        toast.success('Category added successfully!'); // Show success toast
        setName('');
        setIconName('FaBeer'); // Reset to default icon
        fetchCategories(); // Refresh categories after adding a new one
      } else {
        const data = await res.json(); // Get response data for error handling
        toast.error(data.error || 'Error adding category'); // Show error toast
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('An error occurred while adding the category.'); // Show error toast
    }
  };

  const handleEdit = async (category: Category) => {
    setEditingCategory(category); // Set the category to edit
    setName(category.name); // Populate the name field
    setIconName(category.icon); // Populate the icon name
  };

  const handleDelete = async (slug: string) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this category?');
    if (!confirmDelete) return;

    try {
      const res = await fetch(`/api/categories/delete?slug=${slug}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Category deleted successfully!'); // Show success toast
        fetchCategories(); // Refresh categories after deletion
      } else {
        const data = await res.json();
        toast.error(data.error || 'Error deleting category');
      }
    } catch (error) {
      console.error('Error deleting category:', error);
      toast.error('An error occurred while deleting the category.');
    }
  };

  // Render the icon based on the iconName
  const renderIcon = () => {
    const IconComponent = Icons[iconName as keyof typeof Icons]; // Use type assertion
    return IconComponent ? <IconComponent size={24} /> : <span>Icon not found</span>; // Fallback if icon not found
  };

  // Helper function to render category icon
  const renderIconForCategory = (iconName: string) => {
    const IconComponent = Icons[iconName as keyof typeof Icons]; // Use type assertion
    return IconComponent ? <IconComponent size={24} /> : <span>Icon not found</span>; // Fallback if icon not found
  };

  return (
    <>
      <ToastContainer /> {/* Add ToastContainer for toast notifications */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Category Name"
            className="border rounded p-2"
            required
          />
        </div>
        <div>
          <label className="block mb-2">Enter Icon Name:</label>
          <input
            value={iconName}
            onChange={(e) => setIconName(e.target.value)} // Update icon name input
            placeholder="Icon name (e.g., FaBeer)"
            className="border rounded p-2"
            required
          />
          <div className="mt-2">
            {renderIcon()} {/* Render the icon based on iconName */}
          </div>
        </div>
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          {editingCategory ? 'Update Category' : 'Add Category'} {/* Change button text based on editing state */}
        </button>
      </form>

      {/* Existing Categories Section */}
      <div className="mt-8">
        <h2 className="text-xl font-bold">Existing Categories</h2>
        <ul className="space-y-2 mt-4">
          {categories.map((category) => (
            <li key={category.slug} className="flex items-center space-x-2">
              <span className="text-lg">{renderIconForCategory(category.icon)}</span> {/* Render the icon for the category */}
              <span>{category.name}</span>
              <button
                onClick={() => handleEdit(category)} // Edit button
                className="ml-2 bg-yellow-500 text-white px-2 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(category.slug)} // Delete button
                className="ml-2 bg-red-500 text-white px-2 py-1 rounded"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default AddCategoryForm;
