import React, { useEffect, useState } from "react";
import * as Icons from "react-icons/fa"; // Import all Font Awesome icons
import Link from "next/link"; // Import Link component from Next.js
import ListingMap from "./ListingMap";

interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string;
  created_at: string; // Optional: include if needed
}

interface CategoryWithCount extends Category {
  count: number; // Extend the Category interface to include count
}

export function Hero() {
  const [categories, setCategories] = useState<CategoryWithCount[]>([]);

  // Function to fetch categories and their list counts
  const fetchCategories = async () => {
    try {
      const categoryResponse = await fetch("/api/categories/get");
      const countResponse = await fetch("/api/get-list-categories");

      if (categoryResponse.ok && countResponse.ok) {
        const categoriesData: Category[] = await categoryResponse.json();
        const countsData: { category: string; count: number }[] = await countResponse.json();

        // Create a map for counts by category
        const countsMap = countsData.reduce((acc, curr) => {
          acc[curr.category] = curr.count;
          return acc;
        }, {} as Record<string, number>);

        // Combine categories with their counts
        const combinedCategories = categoriesData.map(category => ({
          ...category,
          count: countsMap[category.slug] || 0, // Default to 0 if not found
        }));

        setCategories(combinedCategories);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  // Fetch categories on component mount
  useEffect(() => {
    fetchCategories();
  }, []);

  // Helper function to render category icon
  const renderIconForCategory = (iconName: string) => {
    const IconComponent = Icons[iconName as keyof typeof Icons];
    return IconComponent ? (
      <IconComponent size={40} className="text-slate-200 transition-transform transform hover:scale-110" />
    ) : (
      <span>Icon not found</span>
    );
  };

  return (
    <>
  
       
        <ListingMap/>

    </>
  );
}
