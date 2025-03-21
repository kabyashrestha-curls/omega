"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';

interface Category {
  name: string;
  count: number;
}

const ProjectCategories: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/get-project-categories');
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const renderSkeleton = () => (
    <div className="bg-slate-300 p-4 shadow-md rounded-md">
      {[...Array(5)].map((_, index) => (
        <div className="flex items-center justify-between pl-5 pb-1 pr-5 pt-1 animate-pulse" key={index}>
          <div className="w-1/2 h-6 bg-gray-400 rounded-md"></div>
          <div className="bg-gray-400 text-transparent rounded-full w-6 h-6 flex items-center justify-center"></div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-slate-700 p-4 shadow-md rounded-md">
      <h2 className="text-xl font-bold mb-4 text-slate-300">Project Categories</h2>
      {loading ? (
        renderSkeleton()
      ) : (
        <div className="bg-slate-300 shadow-md rounded-md">
          {categories.length > 0 ? (
            categories.map((category, index) => (
              <Link href={`/projects/categories/${category.name}`} key={index}>
                <div className="flex items-center justify-between pl-5 pb-1 pr-5 pt-1 hover:bg-slate-200 transition-colors">
                  <p className="text-slate-700 text-lg hover:text-slate-100 cursor-pointer">
                    {category.name}
                  </p>
                  <div className="bg-slate-700 text-white rounded-full w-6 h-6 flex items-center justify-center">
                    {category.count}
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <p className="text-slate-300 text-center py-2">No categories available</p>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectCategories;
