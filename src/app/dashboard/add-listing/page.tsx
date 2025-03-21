"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic'; 
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CreatableSelect from 'react-select/creatable';


// Import QuillEditor dynamically
const QuillEditor = dynamic(() => import('../../../components/QuillEditor'), { ssr: false });



interface Category {
  name: string;
}




const AddListing: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [category, setCategory] = useState('');
  const [duration, setDuration] = useState('');
  const [price, setPrice] = useState('');
  const [maxElevation, setMaxElevation] = useState('');
  const [youtubeLink, setYoutubeLink] = useState('');
  const [existingCategories, setExistingCategories] = useState<Category[]>([]);
  const router = useRouter();

  const [packageIncludes, setPackageIncludes] = useState(''); // New state for package includes
  const [packageExcludes, setPackageExcludes] = useState(''); // New state for package excludes
  const [loading, setLoading] = useState(false);


  const [itinerary, setItinerary] = useState([{ day: 1, title: '', activities: '', maxElevation: '' }]);

  const handleItineraryChange = (index: number, field: 'title' | 'activities' | 'maxElevation', value: string) => {
    const newItinerary = [...itinerary];
    newItinerary[index][field] = value;
    setItinerary(newItinerary);
  };
  

const addItineraryDay = () => {
  setItinerary([...itinerary, { day: itinerary.length + 1, title: '', activities: '', maxElevation: '' }]);
};

const removeItineraryDay = (index: number) => {
  const updatedItinerary = itinerary.filter((_, dayIndex) => dayIndex !== index);
  setItinerary(updatedItinerary);
};


  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('/api/get-listing-categories');
        const categories = await res.json();
        console.log(categories);
        setExistingCategories(categories);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .replace(/ /g, '-')
      .replace(/[^\w-]+/g, '')
      .slice(0, 50); // Limit slug length
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    setImages(newImages);
    setImagePreviews(newPreviews);
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const slug = generateSlug(title);
  const formData = new FormData();
  setLoading(true);
  formData.append('title', title);
  formData.append('slug', slug);
  formData.append('description', description);
  formData.append('categories', category);
  formData.append('duration', duration);
  formData.append('price', price);
  formData.append('maxElevation', maxElevation);
  formData.append('youtubeLink', youtubeLink); // Add YouTube link to form data

  formData.append('packageIncludes', packageIncludes); // Add package includes to form data
  formData.append('packageExcludes', packageExcludes); // Add package excludes to form data

  images.forEach((image) => {
    formData.append('images', image); // Append images
  });

  // Convert itinerary to JSON and append to FormData
  formData.append('itinerary', JSON.stringify(itinerary)); // Store itinerary as JSON

  const token = localStorage.getItem('token');
  try {
    const res = await fetch('/api/add-listing', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });

    setLoading(false); // Reset loading state
    if (res.ok) {
      toast.success('Listing created successfully', { position: 'top-right', autoClose: 3000 });
      setTimeout(() => {
        router.push('/dashboard/manage-listings');
      }, 3000);
    } else {
      toast.error('Failed to create listing, please try again', { position: 'top-right', autoClose: 3000 });
    }
  } catch (error) {
    setLoading(false); // Reset loading state
    console.error('Error creating listing:', error);
    toast.error('Failed to create listing, please try again', { position: 'top-right', autoClose: 3000 });
  }
};

  


  const handleCategoryChange = (newValue: any) => {
    setCategory(newValue ? newValue.value : '');
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    // Append new files to the existing images
    setImages((prevImages) => [...prevImages, ...files]);
  
    // Generate previews for new files and append to existing previews
    const newPreviews = files.map((file) => URL.createObjectURL(file));
    setImagePreviews((prevPreviews) => [...prevPreviews, ...newPreviews]);
  };
  

  return (
    <div className="container mx-auto px-4 py-8 bg-gray-100 rounded-lg shadow-lg">
      <ToastContainer />
      <h1 className="text-3xl font-bold mb-8 text-center">Add New Package</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-lg font-medium mb-2 text-gray-700" htmlFor="title">Title</label>
                <input
                  id="title"
                  type="text"
                  placeholder="Enter package title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-lg font-medium mb-2 mt-6 text-gray-700" htmlFor="description">Description</label>
                <div className="bg-white rounded-lg shadow-md">
                  <QuillEditor onChange={setDescription} />
                </div>
              </div>
              <div>
  <label className="block text-lg font-medium mb-2 text-gray-700">Itinerary</label>
  {itinerary.map((day, index) => (
    <div key={index} className="mb-4 border p-4 rounded-lg bg-white shadow-sm">
      <label className="block text-md font-medium mb-1 text-gray-600">Day {index + 1}</label>

      <input
        type="text"
        placeholder={`Title for Day ${index + 1}`}
        value={day.title}
        onChange={(e) => handleItineraryChange(index, 'title', e.target.value)}
        className="w-full px-4 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <textarea
        placeholder={`Activities for Day ${index + 1}`}
        value={day.activities}
        onChange={(e) => handleItineraryChange(index, 'activities', e.target.value)}
        className="w-full px-4 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="number"
        placeholder={`Max Elevation for Day ${index + 1} (in meters)`}
        value={day.maxElevation}
        onChange={(e) => {
          const value = parseInt(e.target.value, 10);
          if (value >= 0 || e.target.value === '') {
            handleItineraryChange(index, 'maxElevation', e.target.value);
          }
        }}
        className="w-full px-4 py-2 mb-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        type="button"
        onClick={() => removeItineraryDay(index)}
        className="text-red-500 mt-2"
      >
        Remove Day
      </button>
    </div>
  ))}
  <button
    type="button"
    onClick={addItineraryDay}
    className="mt-4 px-4 py-2 bg-green-500 text-white font-bold rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
  >
    Add Another Day
  </button>
</div>

               {/* New fields for Package Includes and Excludes */}
               <div>
                <label className="block text-lg font-medium mb-2 text-gray-700" htmlFor="packageIncludes">Package Includes</label>
                <textarea
                  id="packageIncludes"
                  placeholder="List what is included in the package"
                  value={packageIncludes}
                  onChange={(e) => setPackageIncludes(e.target.value)}
                  className="w-full h-24 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-lg font-medium mb-2 text-gray-700" htmlFor="packageExcludes">Package Excludes</label>
                <textarea
                  id="packageExcludes"
                  placeholder="List what is excluded from the package"
                  value={packageExcludes}
                  onChange={(e) => setPackageExcludes(e.target.value)}
                  className="w-full h-24 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>



            </div>
          </div>
          <div className="md:col-span-1">
            <div className="flex flex-col space-y-6">
              <label className="block text-lg font-medium mb-2 text-gray-700" htmlFor="images">Upload Images</label>
              <input
                id="images"
                type="file"
                multiple
                onChange={handleImageChange}
                className="w-full text-gray-700"
              />
              <div className="mt-4 grid grid-cols-3 gap-2">
  {imagePreviews.map((src, index) => (
    <div key={index} className="relative">
      <img
        src={src}
        alt={`Preview ${index + 1}`}
        className=" w-full h-full object-cover rounded"
      />
      <button
        type="button"
        onClick={() => removeImage(index)}
        className="absolute top-1 right-1 text-red-500 bg-white rounded-full p-1"
      >
        &times;
      </button>
    </div>
  ))}
</div>
              <div className="mb-5">
                <label className="block text-l font-medium mb-2 text-gray-700" htmlFor="youtubeLink">YouTube Video Link</label>
                <input
                  id="youtubeLink"
                  type="text"
                  placeholder="Enter YouTube embed link"
                  value={youtubeLink}
                  onChange={(e) => setYoutubeLink(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="mb-5">
                <label className="block text-l font-medium mb-2 text-gray-700" htmlFor="category">Category</label>
                <CreatableSelect
  isClearable
  options={existingCategories.map((cat) => ({ label: cat, value: cat }))} // Map directly to label and value
  onChange={handleCategoryChange}
  placeholder="Select or create a category"
/>

              </div>
              <div className="mb-5">
  <label className="block text-l font-medium mb-2 text-gray-700" htmlFor="duration">Duration </label>
  <input
    id="duration"
    type="number"
    placeholder="Enter duration (e.g., 5)"
    value={duration}
    onChange={(e) => {
      const value = parseInt(e.target.value, 10);
      if (value >= 0 || e.target.value === '') {
        setDuration(e.target.value);
      }
    }}
    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    required
  />
</div>
<div className="mb-5">
  <label className="block text-l font-medium mb-2 text-gray-700" htmlFor="price">Price</label>
  <input
    id="price"
    type="number"
    placeholder="Enter price (e.g., 500)"
    value={price}
    onChange={(e) => {
      const value = parseInt(e.target.value, 10);
      if (value >= 0 || e.target.value === '') {
        setPrice(e.target.value);
      }
    }}
    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    required
  />
</div>

<div className="mb-5">
  <label className="block text-l font-medium mb-2 text-gray-700" htmlFor="maxElevation">Max Elevation (m)</label>
  <input
    id="maxElevation"
    type="number"
    placeholder="Enter max elevation (e.g., 3000)"
    value={maxElevation}
    onChange={(e) => {
      const value = parseInt(e.target.value, 10);
      if (value >= 0 || e.target.value === '') {
        setMaxElevation(e.target.value);
      }
    }}
    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    required
  />
</div>

            </div>
          </div>
        </div>
        <button
      type="submit"
      className={`mt-4 px-4 py-2 bg-blue-500 text-white font-bold rounded-lg shadow-md ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
      disabled={loading} // Disable button while loading
    >
      {loading ? 'Creating...' : 'Create Listing'}
    </button>
      </form>
    </div>
);

};

export default AddListing;
