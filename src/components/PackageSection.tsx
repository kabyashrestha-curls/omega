// src/components/PackageSection.tsx

import React from 'react';

interface PackageSectionProps {
  title: string;
  items: string[];
  setItems: (items: string[]) => void;
}


const PackageSection: React.FC<PackageSectionProps> = ({ title, items, setItems }) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    // Split items by new line instead of comma
    setItems(e.target.value.split('\n').map(item => item.trim()).filter(item => item)); // Filter to remove empty items
  };

  return (
    <div>
      <label className="block text-lg font-medium mb-2">{title}</label>
      <textarea
        value={items.join('\n')} // Join items with new line for display
        onChange={handleInputChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
        placeholder="Enter each item on a new line"
        rows={4} // You can adjust the number of visible rows as needed
      />
     
    </div>
  );
};

export default PackageSection;
