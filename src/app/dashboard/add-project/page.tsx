"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface Category {
  name: string;
}

const QuillEditor = dynamic(() => import('../../../components/QuillEditor'), { ssr: false });

const AddProject: React.FC = () => {
  const [title, setTitle] = useState('');
  const [editorHtml, setEditorHtml] = useState('');
  const [keyExperts, setKeyExperts] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [category, setCategory] = useState('');
  const [existingCategories, setExistingCategories] = useState<Category[]>([]);
  const [date, setDate] = useState<string | null>(null);
  const [isOngoing, setIsOngoing] = useState(false);
  const [client, setClient] = useState('');
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false); // Add loading state

  const router = useRouter();

  useEffect(() => {
    const fetchCategories = async () => {
      setIsLoading(true); // Set loading state to true
      try {
        const res = await fetch('/api/get-project-categories');
        if (res.ok) {
          const categories = await res.json();
          setExistingCategories(categories);
        } else {
          console.error('Failed to fetch categories');
          toast.error('Failed to fetch categories');
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
        toast.error('Error fetching categories');
      } finally {
        setIsLoading(false); // Set loading state to false
      }
    };

    fetchCategories();
  }, []);

  const handleOngoingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsOngoing(e.target.checked);
    if (e.target.checked) {
      setDate('1969-12-31T18:30:00.000Z');
    } else {
      setDate(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true); // Set loading state to true
  
    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', editorHtml);
    formData.append('keyExperts', keyExperts);
    formData.append('categories', category);
    formData.append('date', isOngoing ? '' : (date || '1970-01-01'));
    formData.append('client', client);
    formData.append('amount', amount);
    if (image) formData.append('image', image);
  
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('Token not found');
      return;
    }
  
    const toastPromise = async () => {
      try {
        const res = await fetch('/api/add-project', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
          body: formData,
        });
  
        if (!res.ok) throw new Error('Failed to create project');
  
        return 'Project created successfully';
      } catch (error) {
        throw new Error('Failed to create project');
      }
    };
  
    toast.promise(
      toastPromise(),
      {
        pending: 'Creating project...',
        success: 'Project created successfully!',
        error: 'Failed to create project',
      },
      {
        autoClose: 5000, // Adjust as needed
      }
    ).then(() => {
      router.push('/dashboard/manage-projects');
    }).finally(() => {
      setIsLoading(false); // Set loading state to false
    });
  };
  
  

  return (
    <div className="container mx-auto px-4 py-8 bg-slate-200">
      <ToastContainer /> {/* Add ToastContainer here */}
      <h1 className="text-3xl font-bold mb-8">Add New Project</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <label className="block text-lg font-medium mb-2" htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <label className="block text-lg font-medium mb-2 mt-6" htmlFor="content">Content</label>
            <div>
              <QuillEditor onChange={setEditorHtml} />
            </div>
            <label className="block text-lg font-medium mb-2 mt-6" htmlFor="keyExperts">Key Expertise</label>
            <textarea
              id="keyExperts"
              placeholder="Key Experts"
              value={keyExperts}
              onChange={(e) => setKeyExperts(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="md:col-span-1">
            <div className="flex flex-col space-y-6">
              <label className="block text-lg font-medium mb-2" htmlFor="image">Upload Image</label>
              <input
                id="image"
                type="file"
                onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)}
                className="w-full text-gray-700"
              />
              <label className="block text-lg font-medium mb-2" htmlFor="category">Category</label>
              <input
                id="category"
                type="text"
                placeholder="Type or select a category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                list="category-suggestions"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <datalist id="category-suggestions">
                {existingCategories.map((cat) => (
                  <option key={cat.name} value={cat.name} />
                ))}
              </datalist>
              <label className="block text-lg font-medium mb-2">
                <input
                  type="checkbox"
                  checked={isOngoing}
                  onChange={handleOngoingChange}
                  className="mr-2"
                />
                Ongoing Project
              </label>
              <label className="block text-lg font-medium mb-2" htmlFor="date">Date</label>
              <input
                id="date"
                type="date"
                value={isOngoing ? '' : date || ''}
                onChange={(e) => setDate(e.target.value)}
                disabled={isOngoing}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <label className="block text-lg font-medium mb-2" htmlFor="client">Client</label>
              <input
                id="client"
                type="text"
                placeholder="Client"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <label className="block text-lg font-medium mb-2" htmlFor="amount">Project Construction Cost</label>
              <input
                id="amount"
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button type="submit" className="w-full bg-blue-500 text-white font-bold py-2 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
                {isLoading ? 'Submitting...' : 'Add Project'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddProject;
