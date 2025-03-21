"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic'; // Import dynamic from next/dynamic for dynamic imports
import { toast, ToastContainer } from 'react-toastify'; // Import Toastify functions
import 'react-toastify/dist/ReactToastify.css'; // Import Toastify CSS

// Use dynamic import for QuillEditor to load it only on the client-side
const QuillEditor = dynamic(() => import('../../../components/QuillEditor'), { ssr: false });

const AddArticle: React.FC = () => {
  const [articleTitle, setArticleTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append('article_title', articleTitle);
    formData.append('subtitle', subtitle);
    formData.append('content', content);
    if (image) formData.append('image', image);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('User not authenticated');
      }

      const res = await fetch('/api/articles/add', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      if (res.ok) {
        toast.success('Article created successfully'); // Show success notification
        setTimeout(() => {
          router.push('/dashboard/manage-articles');
        }, 2000); // Delay navigation to allow Toastify notification to be visible
      } else {
        toast.error('Failed to create article, please try again'); // Show error notification
      }
    } catch (error) {
      console.error('Error creating article:', error);
      toast.error('Failed to create article'); // Show error notification
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 bg-slate-200">
      <h1 className="text-3xl font-bold mb-8">Add New Article</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-medium mb-2" htmlFor="articleTitle">Article Title</label>
            <input
              id="articleTitle"
              type="text"
              placeholder="Article Title"
              value={articleTitle}
              onChange={(e) => setArticleTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <label className="block text-lg font-medium mb-2 mt-6" htmlFor="subtitle">Subtitle</label>
            <input
              id="subtitle"
              type="text"
              placeholder="Subtitle"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <label className="block text-lg font-medium mb-2 mt-6" htmlFor="content">Content</label>
            <QuillEditor onChange={setContent} />
          </div>
          <div>
            <label className="block text-lg font-medium mb-2" htmlFor="image">Upload Image</label>
            <input
              id="image"
              type="file"
              onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)}
              className="w-full text-gray-700"
              required
            />
          </div>
        </div>
        <button type="submit" className="w-full md:w-auto px-4 py-2 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
          Add Article
        </button>
      </form>
      <ToastContainer /> {/* Add ToastContainer component to display notifications */}
    </div>
  );
};

export default AddArticle;
