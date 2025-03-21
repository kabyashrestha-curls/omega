"use client";
import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css'; // Import Quill styles
import { toast, ToastContainer } from 'react-toastify'; // Import Toastify
import 'react-toastify/dist/ReactToastify.css'; // Import Toastify CSS

interface Article {
  article_title: string;
  subtitle: string;
  content: string;
  image_url: string;
}

const EditArticle: React.FC = () => {
  const [articleTitle, setArticleTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [currentImageUrl, setCurrentImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(true); // Loading state
  const [isSubmitting, setIsSubmitting] = useState(false); // Submitting state
  const router = useRouter();
  const params = useParams();

  const id = params?.id as string | undefined;

  useEffect(() => {
    if (!id) {
      router.push('/dashboard/manage-articles');
      return;
    }

    const fetchArticle = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          throw new Error('User not authenticated');
        }
        
        const res = await fetch(`/api/get-article/${id}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error('Failed to fetch article');
        }

        const data: Article = await res.json();
        setArticleTitle(data.article_title);
        setSubtitle(data.subtitle);
        setContent(data.content);
        setCurrentImageUrl(data.image_url);
      } catch (error) {
        console.error('Error fetching article:', error);
        toast.error('Failed to fetch article');
        router.push('/dashboard/manage-articles');
      } finally {
        setIsLoading(false); // Set loading state to false
      }
    };

    fetchArticle();
  }, [id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true); // Set submitting state to true
  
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
  
      const res = await fetch(`/api/update-article/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });
  
      if (res.ok) {
        toast.success('Article updated successfully');
        // Wait for the toast to be visible before redirecting
        setTimeout(() => {
          router.push('/dashboard/manage-articles');
        }, 2000); // Adjust the delay to match the Toastify duration
      } else {
        throw new Error('Failed to update article');
      }
    } catch (error) {
      console.error('Error updating article:', error);
      toast.error('Failed to update article');
    } finally {
      setIsSubmitting(false); // Set submitting state to false
    }
  };
  

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 bg-slate-200">
        <h1 className="text-3xl font-bold mb-8">Edit Article</h1>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="h-8 bg-gray-300 animate-pulse mb-4 rounded"></div>
              <div className="h-6 bg-gray-300 animate-pulse mb-4 rounded"></div>
              <div className="h-40 bg-gray-300 animate-pulse mb-4 rounded"></div>
            </div>
            <div>
              <div className="h-32 bg-gray-300 animate-pulse mb-4 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 bg-slate-200">
      <ToastContainer /> {/* Ensure ToastContainer is included */}
      <h1 className="text-3xl font-bold mb-8">Edit Article</h1>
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
            <ReactQuill
              value={content}
              onChange={setContent}
              className="border border-gray-300 rounded-lg"
              modules={{
                toolbar: [

                  [{ 'header': '1' }, { 'header': '2' }, { 'font': [] }],
                  [{ 'size': [] }],
                  ['bold', 'italic', 'underline', 'strike', 'blockquote'],
                  [{ 'list': 'ordered' }, { 'list': 'bullet' },
                   { 'indent': '-1' }, { 'indent': '+1' }],
                  ['link', 'image', 'video'],
                  ['clean']
                ],
              }}
              formats={[
                'header', 'font', 'size',
                'bold', 'italic', 'underline', 'strike', 'blockquote',
                'list', 'bullet', 'indent',
                'link', 'image', 'video'
              ]}
            />
          </div>
          <div>
            {currentImageUrl && (
              <div className="mb-4">
                <img src={currentImageUrl} alt="Current image" className="w-full h-auto rounded-lg" />
              </div>
            )}
            <label className="block text-lg font-medium mb-2" htmlFor="image">Upload New Image</label>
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
          className={`px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:bg-blue-600 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Updating...' : 'Update Article'}
        </button>
      </form>
    </div>
  );
};

export default EditArticle;
