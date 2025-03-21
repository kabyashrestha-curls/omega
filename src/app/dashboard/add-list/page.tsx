"use client"
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import FormInput from '../../../components/List/AddList/FormInput';
import ImageUploader from '../../../components/List/AddList/ImageUploader';
import CategorySelector from '../../../components/List/AddList/CategorySelector';
import LocationSection from '../../../components/List/AddList/LocationSection';
import 'ol/ol.css';
import YouTubeLinkInput from '../../../components/List/AddList/YouTubeLink';

// Dynamically import QuillEditor
const QuillEditor = dynamic(() => import('../../../components/QuillEditor'), { ssr: false });

const AddListing: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const [category, setCategory] = useState('');
  const [youtubeLink, setYoutubeLink] = useState('');
  const [existingCategories, setExistingCategories] = useState<{ id: number; name: string; slug: string }[]>([]);

  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [searchLocation, setSearchLocation] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [websiteLink, setWebsiteLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<File[]>([]);
const [imagePreviews, setImagePreviews] = useState<{ [key: string]: string }>({});
  
  const router = useRouter();

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('/api/categories/get');
        if (res.ok) {
          const categories = await res.json();
          setExistingCategories(categories);
        } else {
          console.error('Failed to fetch categories:', res.statusText);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  const generateSlug = (title: string): string =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '') // Remove non-alphanumeric characters
    .replace(/\s+/g, '-')          // Replace spaces with hyphens
    .slice(0, 50);


    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      const slug = generateSlug(title);
      const formData = new FormData();
      setLoading(true);
    
      // Append form data fields
      formData.append('title', title);
      formData.append('slug', slug);
      formData.append('description', description);
      formData.append('category', category);
      formData.append('youtubeLink', youtubeLink || '');  // Optional
      formData.append('address', searchLocation);
      formData.append('latitude', latitude?.toString() || '');
      formData.append('longitude', longitude?.toString() || '');
    
      // Add optional fields only if they are provided
      if (contactEmail) formData.append('contactEmail', contactEmail);
      if (phoneNumber) formData.append('phoneNumber', phoneNumber);
      if (websiteLink) formData.append('websiteLink', websiteLink);
    
      // Handle images (fallback to default if none are provided)
      if (images.length === 0) {
        formData.append('images', '/uploads/default-project-image.jpg');
      } else {
        images.forEach((image) => formData.append('images', image));
      }
    
      const token = localStorage.getItem('token');
      try {
        const res = await fetch('/api/add-list', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
          body: formData,
        });
    
        setLoading(false);
        if (res.ok) {
          toast.success('Listing created successfully', { position: 'top-right', autoClose: 3000 });
          router.push('/dashboard/manage-lists');
        } else {
          toast.error('Failed to create listing, please try again', { position: 'top-right', autoClose: 3000 });
        }
      } catch (error) {
        setLoading(false);
        console.error('Error creating listing:', error);
        toast.error('Failed to create listing, please try again', { position: 'top-right', autoClose: 3000 });
      }
    };
    

  return (
    <div className="container mx-auto px-4 py-8 bg-gray-100 rounded-lg shadow-lg">
      <ToastContainer />
      <h1 className="text-3xl font-bold mb-8 text-center">Add New Listing</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <div className="grid grid-cols-1 gap-6">
              <FormInput
                id="title"
                label="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter package title"
                required
              />
           <div>
  <label className="block text-lg font-medium mb-2 text-gray-700">
    Description <span className="text-red-500">*</span>
  </label>
  <div className="bg-white rounded-lg shadow-md">
    <QuillEditor onChange={setDescription} required />
  </div>
</div>
              <LocationSection
                latitude={latitude}
                longitude={longitude}
                setLatitude={setLatitude}
                setLongitude={setLongitude}
                handleLocationSelect={(lat, lon) => {
                  setLatitude(lat);
                  setLongitude(lon);
                }}
                handleSearchLocationChange={setSearchLocation}
                
              />
            </div>
          </div>
          <div className="md:col-span-1">
  <div className="mb-4">
    <ImageUploader
      images={images}
      setImages={setImages}
      imagePreviews={imagePreviews}
      setImagePreviews={setImagePreviews}
    />
  </div>

  <div className="mb-4">
    <YouTubeLinkInput youtubeLink={youtubeLink} setYoutubeLink={setYoutubeLink} />
  </div>

  <div className="mb-4">
    <CategorySelector
      existingCategories={existingCategories} // Pass the list of categories fetched
      category={category} // Bind to selected category state
      setCategory={setCategory} // Update selected category
    />
  </div>

  <div className="mb-4">
    <FormInput
      id="contactEmail"
      label="Contact Email"
      type="email"
      value={contactEmail}
      onChange={(e) => setContactEmail(e.target.value)}
      placeholder="Enter contact email (optional)"
    />
  </div>

  <div className="mb-4">
    <FormInput
      id="phoneNumber"
      label="Phone Number"
      type="tel"
      value={phoneNumber}
      onChange={(e) => setPhoneNumber(e.target.value)}
      placeholder="Enter phone number (optional)"
    />
  </div>

  <div className="mb-4">
    <FormInput
      id="websiteLink"
      label="Website Link"
      type="url"
      value={websiteLink}
      onChange={(e) => setWebsiteLink(e.target.value)}
      placeholder="Enter website link (optional)"
    />
  </div>
</div>

        </div>
        <button
          type="submit"
          className={`mt-4 px-4 py-2 bg-blue-500 text-white font-bold rounded-lg shadow-md ${
            loading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          disabled={loading}
        >
          {loading ? 'Creating...' : 'Create Listing'}
        </button>
      </form>
    </div>
  );
};

export default AddListing;
