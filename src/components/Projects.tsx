"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaCalendarAlt, FaTag, FaFilter, FaCheckCircle, FaArrowRight, FaArrowCircleRight } from 'react-icons/fa';

interface Project {
  id: number;
  title: string;
  description: string;
  image_url: string | null;
  date: string | null; // Assuming this is the field that determines ongoing/completed
  slug: string;
  categories: string; // Field for category
}

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<string>('all'); // 'all', 'ongoing', 'completed'
  const [selectedCategory, setSelectedCategory] = useState<string>('all'); // 'all' or specific category
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/get-all-projects'); // Adjust endpoint according to your API
        const data: Project[] = await response.json();

        // Extract unique categories
        const uniqueCategories = Array.from(new Set(data.map((project) => project.categories))) as string[];
        setCategories(['all', ...uniqueCategories]);

        setProjects(data);
        setFilteredProjects(data); // Initialize filtered projects with all projects
        setLoading(false); // Set loading to false once data is fetched
      } catch (error) {
        console.error('Error fetching projects:', error);
        setLoading(false); // Ensure loading is stopped even if there's an error
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    let filtered: Project[] = [];
    if (filter === 'all') {
      filtered = projects;
    } else if (filter === 'ongoing') {
      filtered = projects.filter(project => isProjectOngoing(project.date));
    } else if (filter === 'completed') {
      filtered = projects.filter(project => !isProjectOngoing(project.date));
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(project => project.categories === selectedCategory);
    }

    setFilteredProjects(filtered);
  }, [projects, filter, selectedCategory]);

  const handleFilterChange = (selectedFilter: string) => {
    setFilter(selectedFilter);
  };

  const handleCategoryChange = (selectedCategory: string) => {
    setSelectedCategory(selectedCategory);
  };

  const isProjectOngoing = (date: string | null) => {
    return !date || date === '1969-12-31T00:00:00.000Z' || date === '1969-12-30T18:30:00.000Z';
  };

  const renderProjects = () => {
    return filteredProjects.map((project) => (
      <div
        key={project.id}
        className="bg-gray-200 p-4 shadow-md rounded-md group transform transition-transform duration-300 hover:scale-105"
      >
        <Link href={`/projects/${project.slug}`}>
          <p className="text-lg font-bold cursor-pointer text-gray-700">{project.title}</p>
        </Link>
        <p className="text-gray-500">{project.description}</p>
        {project.image_url && (
          <div className="w-full h-32 relative mb-2 overflow-hidden">
            <Image
              src={project.image_url}
              alt={project.title}
              layout="fill"
              objectFit="cover"
              className="rounded-lg"
            />
          </div>
        )}
        <p className="text-sm text-gray-400">
          {project.date && !isProjectOngoing(project.date)
            ? new Date(project.date).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric'
              })
            : ''}
        </p>
        <p className="text-sm font-semibold flex items-center">
          {isProjectOngoing(project.date)
            ? <FaArrowCircleRight className="mr-1 text-amber-500" />
            : <FaCheckCircle className="mr-1 text-green-500" />}
          {isProjectOngoing(project.date) ? 'Ongoing' : 'Completed'}
        </p>
      </div>
    ));
  };

  const renderSkeletons = () => (
    <>
      {[...Array(6)].map((_, index) => (
        <div
          key={index}
          className="bg-gray-200 p-4 shadow-md rounded-md animate-pulse"
        >
          <div className="w-full h-32 bg-gray-300 rounded-lg mb-2"></div>
          <div className="h-6 bg-gray-300 rounded-md mb-2"></div>
          <div className="h-4 bg-gray-300 rounded-md mb-2"></div>
          <div className="h-4 bg-gray-300 rounded-md"></div>
        </div>
      ))}
    </>
  );

  return (
    <div className="space-y-4">
      {/* Filter controls */}
      <div className="flex items-center space-x-4 mb-4">
        {/* Date Filter */}
        <div className="flex items-center space-x-2">
          <FaFilter />
          <button
            className={`px-4 py-2 rounded-lg ${filter === 'All' ? 'bg-slate-700 text-white' : 'bg-slate-500 text-gray-100'}`}
            onClick={() => handleFilterChange('all')}
          >
            All
          </button>
          <button
            className={`px-4 py-2 rounded-lg ${filter === 'ongoing' ? 'bg-lime-500 text-white' : 'bg-lime-300 text-gray-700'}`}
            onClick={() => handleFilterChange('ongoing')}
          >
            <FaArrowCircleRight className="inline mr-1" /> Ongoing
          </button>
          <button
            className={`px-4 py-2 rounded-lg ${filter === 'completed' ? 'bg-sky-700 text-white' : 'bg-sky-300 text-gray-700'}`}
            onClick={() => handleFilterChange('completed')}
          >
            <FaCheckCircle className="inline mr-1" /> Completed
          </button>
        </div>

        {/* Category Filter */}
        <div className="flex items-center space-x-2">
          <FaTag />
          <select
            id="category-filter"
            className="bg-gray-200 border border-gray-300 rounded-lg p-2"
            value={selectedCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading ? renderSkeletons() : renderProjects()}
      </div>
    </div>
  );
};

export default Projects;
