// pages/blog/index.tsx

import React from 'react';
// Adjust path as necessary
import Posts from '../../components/Posts'; // Adjust path as necessary
import Projects from '@/components/Projects';



const BlogPage: React.FC = () => {
  return (
   
     <>
     <h1 className="text-3xl font-bold mb-4 mt-4 text-slate-700">Projects</h1>
      <Projects></Projects>
      </>
    
  );
};

export default BlogPage;
