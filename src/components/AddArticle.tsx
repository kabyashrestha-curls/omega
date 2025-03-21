"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

import QuillEditor from '@/components/QuillEditor';

const AddArticle: React.FC = () => {
  const [articleTitle, setArticleTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false); // Added state
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Get token from localStorage
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Authorization token is missing.');
      setIsSubmitting(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('title', articleTitle);
      formData.append('subtitle', subtitle);
      formData.append('content', content);
      if (image) {
        formData.append('image', image);
      }

      const response = await fetch('/api/add-post', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (response.ok) {
        alert('Article added successfully!');
        router.push('/articles'); // Redirect to articles list or another page
      } else {
        const error = await response.json();
        alert(`Failed to add article: ${error.error}`);
      }
    } catch (error) {
      console.error('Error submitting article:', error);
      alert('An error occurred while submitting the article.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 bg-gray-200">
      <h1 className="text-3xl font-bold mb-8">Add New Article</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-medium mb-2" htmlFor="articleTitle">
              Article Title
            </label>
            <input
              id="articleTitle"
              type="text"
              placeholder="Article Title"
              value={articleTitle}
              onChange={(e) => setArticleTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <label className="block text-lg font-medium mb-2 mt-6" htmlFor="subtitle">
              Subtitle
            </label>
            <input
              id="subtitle"
              type="text"
              placeholder="Subtitle"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <label className="block text-lg font-medium mb-2 mt-6" htmlFor="content">
              Content
            </label>
            <QuillEditor onChange={setContent} />
          </div>
          <div>
            <label className="block text-lg font-medium mb-2" htmlFor="image">
              Upload Image
            </label>
            <input
              id="image"
              type="file"
              onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)}
              className="w-full text-gray-700"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full md:w-auto px-4 py-2 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Add Article'}
        </button>
      </form>
    </div>
  );
};

export default AddArticle;
