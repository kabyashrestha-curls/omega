"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';


interface Category {
  name: string;
}

const ManageCategories: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [updatedCategoryName, setUpdatedCategoryName] = useState('');

  const router = useRouter();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/get-project-categories');
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      } else {
        console.error('Failed to fetch categories');
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleRenameCategory = async (oldName: string) => {
    if (!updatedCategoryName.trim()) {
      console.error('Category name cannot be empty');
      return;
    }

    try {
      const res = await fetch('/api/rename-category', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ oldName, newName: updatedCategoryName }),
      });

      if (res.ok) {
        setCategories(categories.map(cat => (cat.name === oldName ? { ...cat, name: updatedCategoryName } : cat)));
        setEditingCategory(null);
        setUpdatedCategoryName('');
      } else {
        console.error('Failed to rename category');
      }
    } catch (error) {
      console.error('Error renaming category:', error);
    }
  };

  const handleDeleteCategory = async (name: string) => {
    try {
      const res = await fetch('/api/delete-category', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name }),
      });

      if (res.ok) {
        setCategories(categories.filter(cat => cat.name !== name));
      } else {
        console.error('Failed to delete category');
      }
    } catch (error) {
      console.error('Error deleting category:', error);
    }
  };

  return (
  
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold mb-4">Manage Project Categories</h2>
            <ul className="space-y-4">
              {categories.map(category => (
                <li key={category.name} className="flex items-center justify-between">
                  {editingCategory === category.name ? (
                    <>
                      <input
                        type="text"
                        value={updatedCategoryName}
                        onChange={(e) => setUpdatedCategoryName(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={() => handleRenameCategory(category.name)}
                        className="px-4 py-2 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        Save
                      </button>
                    </>
                  ) : (
                    <>
                      <span>{category.name}</span> {/* Render category.name instead of category */}
                      <div className="space-x-2">
                        <button
                          onClick={() => {
                            setEditingCategory(category.name);
                            setUpdatedCategoryName(category.name);
                          }}
                          className="px-4 py-2 bg-yellow-500 text-white font-bold rounded-lg hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteCategory(category.name)}
                          className="px-4 py-2 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
  
  );
};

export default ManageCategories;
