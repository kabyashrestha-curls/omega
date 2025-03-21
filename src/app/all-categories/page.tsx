"use client"
import React, { useEffect, useState } from 'react';

interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string;
}

const CategoriesList: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await fetch('/api/categories');
      const data = await res.json();
      setCategories(data);
    };

    fetchCategories();
  }, []);

  return (
    <div>
      <h1>Categories</h1>
      <ul>
        {categories.map((category) => (
          <li key={category.id}>
            <img src={category.icon} alt={`${category.name} icon`} width={20} height={20} />
            {category.name} ({category.slug})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoriesList;
