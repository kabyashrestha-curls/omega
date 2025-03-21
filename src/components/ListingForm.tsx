// ListingForm.tsx
import React, { useState } from 'react';

interface ListingFormProps {
  initialData?: {
    title: string;
    description: string;
    duration?: string;
    price?: string;
    maxElevation?: string;
    youtubeLink?: string;
    packageIncludes?: string[];
    packageExcludes?: string[];
  };
  onSubmit: (data: any) => void;
  isEditing: boolean;
}

const ListingForm: React.FC<ListingFormProps> = ({ initialData, onSubmit, isEditing }) => {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [duration, setDuration] = useState(initialData?.duration || '');
  const [price, setPrice] = useState(initialData?.price || '');
  const [maxElevation, setMaxElevation] = useState(initialData?.maxElevation || '');
  const [youtubeLink, setYoutubeLink] = useState(initialData?.youtubeLink || '');
  const [packageIncludes, setPackageIncludes] = useState(initialData?.packageIncludes || []);
  const [packageExcludes, setPackageExcludes] = useState(initialData?.packageExcludes || []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      title,
      description,
      duration,
      price,
      maxElevation,
      youtubeLink,
      packageIncludes,
      packageExcludes,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-lg font-medium mb-2">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          required
        />
      </div>
      <div>
        <label className="block text-lg font-medium mb-2">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          required
        />
      </div>
      <div>
        <label className="block text-lg font-medium mb-2">Duration</label>
        <input
          type="text"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div>
        <label className="block text-lg font-medium mb-2">Price</label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div>
        <label className="block text-lg font-medium mb-2">Max Elevation</label>
        <input
          type="text"
          value={maxElevation}
          onChange={(e) => setMaxElevation(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div>
        <label className="block text-lg font-medium mb-2">YouTube Link</label>
        <input
          type="url"
          value={youtubeLink}
          onChange={(e) => setYoutubeLink(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div>
        <label className="block text-lg font-medium mb-2">Package Includes</label>
        <input
          type="text"
          value={packageIncludes.join(', ')}
          onChange={(e) => setPackageIncludes(e.target.value.split(',').map(item => item.trim()))}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          placeholder="Comma-separated list"
        />
      </div>
      <div>
        <label className="block text-lg font-medium mb-2">Package Excludes</label>
        <input
          type="text"
          value={packageExcludes.join(', ')}
          onChange={(e) => setPackageExcludes(e.target.value.split(',').map(item => item.trim()))}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          placeholder="Comma-separated list"
        />
      </div>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg">
        {isEditing ? 'Update Listing' : 'Add Listing'}
      </button>
    </form>
  );
};

export default ListingForm;
