"use client";
import { useState } from 'react';
import { toast } from 'react-toastify';

const UpdateFavicon = () => {
  const [favicon, setFavicon] = useState<File | null>(null);

  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    const formData = new FormData();
    if (favicon) {
      formData.append('favicon', favicon);
    }

    const res = await fetch('/api/update-favicon', {
      method: 'POST',
      body: formData,
    });

    if (res.ok) {
      toast.success('Favicon updated successfully');
    } else {
      toast.error('Error updating favicon');
    }
  };

  const handleFileChange = (e: { target: { files: FileList | null }; }) => {
    const file = e.target.files?.[0];
    if (file) {
      setFavicon(file);
    }
  };

  return (
    <div className="max-w-md p-6 bg-slate-800 text-slate-200 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-emerald-400 mb-6">Update Favicon</h2>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
        <div className="flex flex-col">
          <label className="text-slate-300 font-medium mb-1">Upload Favicon</label>
          <input
            type="file"
            onChange={handleFileChange}
            className="border border-slate-600 bg-slate-700 text-slate-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
        </div>
        <button
          type="submit"
          className="py-2 px-4 bg-emerald-500 text-white rounded-lg hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-amber-300 text-sm"
        >
          Update Favicon
        </button>
      </form>
    </div>
  );
};

export default UpdateFavicon;
