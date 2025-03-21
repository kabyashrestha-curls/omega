// pages/blog/index.tsx

import React from 'react';
// Adjust path as necessary
import Posts from '../../components/Posts'; // Adjust path as necessary



const BlogPage: React.FC = () => {
  return (
   
     <>
     <h1 className="text-3xl font-bold mb-4 mt-4 text-slate-700">Blog</h1>
      <Posts></Posts>
      </>
    
  );
};

export default BlogPage;
