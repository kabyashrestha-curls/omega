"use client";
import React, { useEffect, useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
import Link from 'next/link';

Chart.register(ArcElement, Tooltip, Legend);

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
          {categories.map((category, index) => (
            <Link href={`/projects/categories/${category.name}`} key={index}>
              <div className="flex items-center justify-between pl-5 pb-1 pr-5 pt-1 cursor-pointer hover:bg-blue-600">
                <p className="text-slate-700 text-lg">{category.name}</p>
                <div className="bg-slate-700 text-white rounded-full w-6 h-6 flex items-center justify-center">
                  {category.count}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const CategoryPieChart: React.FC = () => {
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

  const data = {
    labels: categories.map(category => category.name),
    datasets: [
      {
        label: 'Number of Projects',
        data: categories.map(category => category.count),
        backgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF',
          '#FF9F40',
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
        ],
        hoverBackgroundColor: [
          '#FF1E56',
          '#1E90FF',
          '#FFD700',
          '#00CED1',
          '#8A2BE2',
          '#FF8C00',
          '#FF1E56',
          '#1E90FF',
          '#FFD700',
        ],
      },
    ],
  };

  const totalProjects = categories.reduce((total, category) => total + category.count, 0);

  const renderSkeleton = () => (
    <div className="bg-slate-200 p-4 shadow-md rounded-md flex flex-col items-center justify-center">
      <div className="w-32 h-32 bg-gray-400 rounded-full animate-pulse"></div>
      <div className="mt-4 w-3/4 h-6 bg-gray-400 rounded-md animate-pulse"></div>
    </div>
  );

  return (
    <div className="bg-stone-300 p-4 shadow-md rounded-md text-slate-200">
      <h2 className="text-xl font-bold mb-4 text-stone-700">
        {loading ? '' : `${totalProjects} Projects Completed`}
      </h2>
      {loading ? renderSkeleton() : <Pie data={data} />}
    </div>
  );
};

export { ProjectCategories, CategoryPieChart };
