// pages/all-lists.tsx
import ActivationsList from '@/components/ActivationList';
import Activations from '@/components/Activations';
import DonorList from '@/components/DonorList/page';
import FeaturedListsSidebar from '@/components/FeaturedListsSidebar';
import React from 'react';

const AllLists: React.FC = () => {
  return (
    <div className="flex flex-col sm:flex-row min-h-screen bg-stone-200">
      {/* Main content area */}
      <div className="w-full sm:w-2/3 px-4 sm:px-8 py-6">
        <ActivationsList />
      </div>

      {/* Right sidebar */}
      <aside className="w-full sm:w-1/3 col-span-1 bg-slate-800 p-6 text-white shadow-lg">
       <DonorList></DonorList>
      </aside>
    </div>
  );
};

export default AllLists;
