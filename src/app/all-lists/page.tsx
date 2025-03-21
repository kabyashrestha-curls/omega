// pages/all-lists.tsx
import AllListings from '@/components/AllListings';
import FeaturedListsSidebar from '@/components/FeaturedListsSidebar';
import React from 'react';

const AllLists: React.FC = () => {
  return (
    <div className="flex flex-col sm:flex-row min-h-screen bg-stone-200">
      {/* Main content area */}
      <div className="w-full sm:w-2/3 px-4 sm:px-8 py-6">
        <AllListings />
      </div>

      {/* Right sidebar */}
      <aside className="w-full sm:w-1/3 px-4 sm:px-8 py-6 bg-slate-700 border-t sm:border-l border-gray-200">
        <FeaturedListsSidebar />
      </aside>
    </div>
  );
};

export default AllLists;
