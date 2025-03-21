"use client";
import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface Category {
  name: string;
}

const EditProject: React.FC = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [currentImageUrl, setCurrentImageUrl] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [newCategory, setNewCategory] = useState<string>('');
  const [date, setDate] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [client, setClient] = useState<string>('');
  const [keyExperts, setKeyExperts] = useState<string>('');
  const [ongoingProject, setOngoingProject] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(true); // Default to true for fetching
  const [isSubmitting, setIsSubmitting] = useState(false); // Add a submitting state

  const router = useRouter();
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  useEffect(() => {
    const fetchProject = async () => {
      setIsLoading(true); // Set loading state to true
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          router.push('/login');
          return;
        }

        const res = await fetch(`/api/get-project/${id}`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error('Failed to fetch project');
        }

        const data = await res.json();
        setTitle(data.title);
        setContent(data.content);
        setCurrentImageUrl(data.image_url);
        setSelectedCategory(data.categories);
        const formattedDate = new Date(data.date).toISOString().split('T')[0];
        setDate(formattedDate);
        setAmount(data.amount);
        setClient(data.client);
        setKeyExperts(data.key_experts);
        setOngoingProject(data.ongoing_project);
      } catch (error) {
        console.error('Error fetching project:', error);
        toast.error('Failed to fetch project');
        router.push('/login');
      } finally {
        setIsLoading(false); // Set loading state to false
      }
    };

    const fetchCategories = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          router.push('/login');
          return;
        }

        const res = await fetch('/api/get-project-categories', {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error('Failed to fetch categories');
        }

        const data = await res.json();
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
        toast.error('Failed to fetch categories');
      }
    };

    fetchProject();
    fetchCategories();
  }, [id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true); // Set submitting state to true
    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    if (image) formData.append('image', image);
    formData.append('amount', amount);
    formData.append('client', client);
    formData.append('key_experts', keyExperts);
    formData.append('categories', selectedCategory);
  
    if (ongoingProject) {
      formData.append('date', '1969-12-31');
    } else {
      formData.append('date', date);
    }
  
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/update-project/${id}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
  
      if (res.ok) {
        toast.success('Project updated successfully');
        setTimeout(() => {
          router.push('/dashboard/manage-projects');
        }, 3000); // Delay redirection for 3 seconds
      } else {
        toast.error('Failed to update project');
      }
    } catch (error) {
      console.error('Error updating project:', error);
      toast.error('Failed to update project');
    } finally {
      setIsSubmitting(false); // Set submitting state to false
    }
  };
  

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value);
  };

  const handleNewCategoryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewCategory(e.target.value);
  };

  const handleOngoingProjectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setOngoingProject(e.target.checked);
    if (e.target.checked) {
      setDate(''); // Clear date if needed
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 bg-slate-200">
      <ToastContainer /> {/* Add ToastContainer here */}
      <h1 className="text-3xl font-bold mb-8">Edit Project</h1>
      {isLoading && !isSubmitting ? ( // Show loading skeletons only while fetching
        <div className="space-y-4">
          <div className="w-full h-12 bg-gray-300 animate-pulse rounded-lg" />
          <div className="w-full h-48 bg-gray-300 animate-pulse rounded-lg" />
          <div className="w-full h-12 bg-gray-300 animate-pulse rounded-lg" />
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-lg font-medium mb-2" htmlFor="title">
                Title
              </label>
              <input
                id="title"
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <label className="block text-lg font-medium mb-2 mt-6" htmlFor="content">
                Description
              </label>
              <ReactQuill
                value={content}
                onChange={setContent}
                className="border border-gray-300 rounded-lg"
                modules={{
                  toolbar: [
                    [{ header: '1' }, { header: '2' }, { font: [] }],
                    [{ size: [] }],
                    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
                    [{ list: 'ordered' }, { list: 'bullet' }, { indent: '-1' }, { indent: '+1' }],
                    ['link', 'image', 'video'],
                    ['clean'],
                  ],
                }}
                formats={[
                  'header',
                  'font',
                  'size',
                  'bold',
                  'italic',
                  'underline',
                  'strike',
                  'blockquote',
                  'list',
                  'bullet',
                  'indent',
                  'link',
                  'image',
                  'video',
                ]}
              />
            </div>
            <div>
              {currentImageUrl && (
                <div className="mb-4">
                  <img src={currentImageUrl} alt="Current image" className="w-full h-auto rounded-lg" />
                </div>
              )}
              <label className="block text-lg font-medium mb-2" htmlFor="image">
                Upload New Image
              </label>
              <input
                id="image"
                type="file"
                onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)}
                className="w-full text-gray-700"
              />
              <label className="block text-lg font-medium mb-2 mt-6" htmlFor="categories">
                Categories
              </label>
              <select
                id="categories"
                value={selectedCategory}
                onChange={handleCategoryChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category.name} value={category.name}>
                    {category.name}
                  </option>
                ))}
                <option value="new">Add New Category</option>
              </select>
              {selectedCategory === 'new' && (
                <input
                  type="text"
                  value={newCategory}
                  onChange={handleNewCategoryChange}
                  placeholder="New Category"
                  className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              )}
              <div className="mt-6">
                <label className="block text-lg font-medium mb-2" htmlFor="date">
                  Date
                </label>
                <div className="flex items-center">
                  <input
                    id="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    disabled={ongoingProject} // Disable date field if ongoingProject is checked
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    id="ongoingProject"
                    type="checkbox"
                    checked={ongoingProject}
                    onChange={handleOngoingProjectChange}
                    className="ml-4 h-5 w-5 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="ongoingProject" className="ml-2 text-gray-700">
                    Ongoing Project
                  </label>
                </div>
              </div>
              <label className="block text-lg font-medium mb-2 mt-6" htmlFor="amount">
                Project Construction Cost
              </label>
              <input
                id="amount"
                type="text"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Amount"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <label className="block text-lg font-medium mb-2 mt-6" htmlFor="client">
                Client
              </label>
              <input
                id="client"
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                placeholder="Client"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <label className="block text-lg font-medium mb-2 mt-6" htmlFor="keyExperts">
                Key Experts
              </label>
              <input
                id="keyExperts"
                type="text"
                value={keyExperts}
                onChange={(e) => setKeyExperts(e.target.value)}
                placeholder="Key Experts"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={isSubmitting} // Disable button while submitting
            className="bg-blue-500 text-white py-3 px-6 mt-8 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {isSubmitting ? 'Updating...' : 'Update Project'}
          </button>
        </form>
      )}
    </div>
  );
};

export default EditProject;
