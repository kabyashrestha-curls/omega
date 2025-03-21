"use client";
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

const UpdateMetadata = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const res = await fetch('/api/metadata/get-metadata');
        if (!res.ok) throw new Error('Failed to fetch metadata');
        const data = await res.json();
        setTitle(data.title);
        setDescription(data.description);
      } catch (error) {
        toast.error('Error fetching metadata');
      }
    };
    fetchMetadata();
  }, []);

  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/metadata/update-metadata', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description }),
      });
      if (!res.ok) throw new Error('Failed to update metadata');
      toast.success('Metadata updated successfully');
      router.push('/'); // Uncomment if you want to redirect after successful update
    } catch (error) {
      toast.error('Error updating metadata');
    }
  };

  return (
    <div className="max-w-2xl p-6 bg-slate-800 text-slate-200 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-emerald-400 mb-6">Update Metadata</h2>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
        <div className="flex flex-col">
          <label className="text-slate-300 font-medium mb-1">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-slate-600 bg-slate-700 text-slate-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            type="text"
            required
          />
        </div>
        <div className="flex flex-col">
          <label className="text-slate-300 font-medium mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border border-slate-600 bg-slate-700 text-slate-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            rows={4}
            required
          />
        </div>
        <button
          type="submit"
          className="py-2 px-4 bg-emerald-500 text-white rounded-lg hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-amber-300 text-sm"
        >
          Update Metadata
        </button>
      </form>
    </div>
  );
};

export default UpdateMetadata;
