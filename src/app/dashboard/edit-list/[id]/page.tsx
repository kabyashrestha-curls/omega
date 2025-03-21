"use client"
import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import 'react-quill/dist/quill.snow.css'; 
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'react-image-gallery/styles/css/image-gallery.css';
import CategorySelection from '@/components/CategorySelection';
import EditListingForm from '@/components/dashboard/edit-listing/EditListingForm';
import AdditionalDetailsForm from '@/components/dashboard/edit-post/AdditionalDetailsForm';
import ImageUploader from '@/components/dashboard/edit-post/ImageUploader';

interface Category {
  id: string;
  name: string;
  slug: string;
}

const EditListing: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [currentImageUrls, setCurrentImageUrls] = useState<string[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [youtubeLink, setYoutubeLink] = useState<string>('');
  const [address, setAddress] = useState('');
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [websiteLink, setWebsiteLink] = useState('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
    if (!id) {
      router.push('/login');
      return;
    }

    const token = localStorage.getItem('token');
    if (token) {
      fetchListing(id, token);
      fetchCategories(token);
    } else {
      router.push('/login');
    }
  }, [router, params]);

  const fetchListing = async (listingId: string, token: string) => {
  setIsLoading(true);
  try {
    const res = await fetch(`/api/get-post/${listingId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (res.ok) {
      const data = await res.json();
      setTitle(data.title);
      setDescription(data.description);
      setCurrentImageUrls(data.image_urls);
      setSelectedCategory(data.category); // Set category directly from response data
      setYoutubeLink(data.youtube_link);
      setAddress(data.address);
      setLatitude(data.latitude);
      setLongitude(data.longitude);
      setPhoneNumber(data.phone_number);
      setContactEmail(data.contact_email);
      setWebsiteLink(data.website_link);
    } else {
      toast.error('Failed to fetch listing data');
    }
  } catch (error) {
    toast.error('Error fetching listing data');
  } finally {
    setIsLoading(false);
  }
};


  // Fetch Categories
  const fetchCategories = async (token: string) => {
    try {
      const res = await fetch('/api/categories/get', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const data = await res.json();
        setCategories(data); // Set categories data
        console.log("Fetched Categories:", data); // Log categories for debugging
      } else {
        toast.error('Failed to fetch categories');
      }
    } catch (error) {
      toast.error('Error fetching categories');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    setIsSubmitting(true);
  
    formData.append('title', title);
    formData.append('description', description);
    formData.append('image_urls', JSON.stringify(currentImageUrls));  // Keep current image URLs
    formData.append('category', selectedCategory);
    formData.append('address', address);
    formData.append('latitude', latitude?.toString() || '');
    formData.append('longitude', longitude?.toString() || '');
    formData.append('youtubeLink', youtubeLink || '');
    formData.append('phone_number', phoneNumber);
    formData.append('contact_email', contactEmail);
    formData.append('website_link', websiteLink);
  
    const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
    const token = localStorage.getItem('token');
  
    try {
      const res = await fetch(`/api/update-post/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });
  
      if (res.ok) {
        toast.success('Listing updated successfully');
      } else {
        toast.error('Failed to update listing');
      }
    } catch (error) {
      toast.error('Error updating listing');
    } finally {
      setIsSubmitting(false);
    }
  };
  

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    // Upload images one by one
    for (const file of files) {
      try {
        const formData = new FormData();
        formData.append('file', file);
  
        const token = localStorage.getItem('token');
        const res = await fetch('/api/upload-image', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
          body: formData,
        });
  
        if (res.ok) {
          const { imageUrl } = await res.json();
  
          // After upload, add the image URL to currentImageUrls
          setCurrentImageUrls((prevUrls) => [...prevUrls, imageUrl]);
  
          // Add the image preview only after successful upload
          setImagePreviews((prevPreviews) => {
            const newPreview = URL.createObjectURL(file);
            
            // Only add if it's not already in the preview list
            return prevPreviews.includes(newPreview)
              ? prevPreviews
              : [...prevPreviews, newPreview];
          });
  
          toast.success('Image uploaded successfully');
        } else {
          toast.error('Failed to upload image');
        }
      } catch (error) {
        toast.error('Error uploading image');
      }
    }
  };
  
  

  const handleRearrangeImages = (newImages: { original: string; thumbnail: string }[]) => {
    setCurrentImageUrls(newImages.map(image => image.original));
  };

  const removeImage = (index: number) => {
    if (index < currentImageUrls.length) {
      const newCurrentImageUrls = currentImageUrls.filter((_, i) => i !== index);
      setCurrentImageUrls(newCurrentImageUrls);
    } else {
      const adjustedIndex = index - currentImageUrls.length;
      const newImages = images.filter((_, i) => i !== adjustedIndex);
      const newPreviews = imagePreviews.filter((_, i) => i !== adjustedIndex);
      setImages(newImages);
      setImagePreviews(newPreviews);
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="container mx-auto px-4 py-8 bg-slate-200">
        <h1 className="text-3xl font-bold mb-8">Edit Post</h1>
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <form onSubmit={handleSubmit} className="flex space-x-4">
            {/* Left Column */}
            <div className="flex-1 space-y-6">
              <EditListingForm
                title={title}
                description={description}
                address={address}
                latitude={latitude}
                longitude={longitude}
                setTitle={setTitle}
                setDescription={setDescription}
                setAddress={setAddress}
                setLatitude={setLatitude}
                setLongitude={setLongitude}
              />
            </div>

            {/* Right Column */}
            <div className="w-1/3 space-y-6">
              <ImageUploader
                images={images}
                currentImageUrls={currentImageUrls}
                onImageChange={handleImageChange}
                onRemoveImage={removeImage}
                onRearrangeImages={handleRearrangeImages}
              />
              <div>
              <CategorySelection
                  categories={categories}  
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                />
              </div>

              <AdditionalDetailsForm
                youtubeLink={youtubeLink}
                phoneNumber={phoneNumber}
                contactEmail={contactEmail}
                websiteLink={websiteLink}
                setYoutubeLink={setYoutubeLink}
                setPhoneNumber={setPhoneNumber}
                setContactEmail={setContactEmail}
                setWebsiteLink={setWebsiteLink}
              />

              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Updating...' : 'Update Listing'}
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
};

export default EditListing;
