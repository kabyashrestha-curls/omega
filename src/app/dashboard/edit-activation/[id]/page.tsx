"use client"
import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import 'react-quill/dist/quill.snow.css'; 
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'react-image-gallery/styles/css/image-gallery.css';
import EditListingForm from '@/components/dashboard/edit-listing/EditListingForm';
import ImageUploader from '@/components/dashboard/edit-listing/ImageUploader';

const EditListing: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [currentImageUrls, setCurrentImageUrls] = useState<string[]>([]);
  const [address, setAddress] = useState('');
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [startDate, setStartDate] = useState<string>(''); // Start date state
  const [endDate, setEndDate] = useState<string>(''); // End date state
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [operatorCallSign, setOperatorCallSign] = useState<string | null>(null);
const [dxccEntity, setDxccEntity] = useState<string | null>(null);
const [contactCount, setContactCount] = useState<number>(0);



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
    } else {
      router.push('/login');
    }
  }, [router, params]);
  
  const fetchListing = async (listingId: string, token: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/get-activation/${listingId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
  
      if (res.ok) {
        const data = await res.json();
  
        // Set fields from the API response
        setTitle(data.title);
        setDescription(data.description);
        setCurrentImageUrls(data.image_urls);
        setAddress(data.address);
        setLatitude(data.coordinates?.x || null);
        setLongitude(data.coordinates?.y || null);
        setStartDate(data.activation_date ? data.activation_date.split('T')[0] : '');
        setEndDate(data.end_date ? data.end_date.split('T')[0] : '');
        setOperatorCallSign(data.operator_callsign || null);
        setDxccEntity(data.dxcc_entity || null);
        setContactCount(data.contact_count || 0);
    
      } else {
        toast.error('Failed to fetch listing data');
      }
    } catch (error) {
      toast.error('Error fetching listing data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    setIsSubmitting(true);

    formData.append('title', title);
    formData.append('description', description);
    formData.append('image_urls', JSON.stringify(currentImageUrls));  // Keep current image URLs
    formData.append('address', address);
    formData.append('latitude', latitude?.toString() || '');
    formData.append('longitude', longitude?.toString() || '');
    formData.append('activation_date', startDate); // Add start date
    formData.append('end_date', endDate); // Add end date

    formData.append('operator_callsign', operatorCallSign || '');
formData.append('dxcc_entity', dxccEntity || '');
formData.append('contact_count', contactCount.toString());



    const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
    const token = localStorage.getItem('token');

    try {
      const res = await fetch(`/api/update-activation/${id}`, {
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
        <h1 className="text-3xl font-bold mb-8">Edit Activation</h1>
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

              {/* Start and End Date Fields */}
              <div className="space-y-4">
                <div>
                  <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">Start Date</label>
                  <input
                    type="date"
                    id="startDate"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label htmlFor="endDate" className="block text-sm font-medium text-gray-700">End Date</label>
                  <input
                    type="date"
                    id="endDate"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
              </div>
              <div>
  <label htmlFor="operatorCallSign" className="block text-sm font-medium text-gray-700">
    Operator Call Sign
  </label>
  <input
    type="text"
    id="operatorCallSign"
    value={operatorCallSign || ''}
    onChange={(e) => setOperatorCallSign(e.target.value)}
    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
  />
</div>

<div>
  <label htmlFor="dxccEntity" className="block text-sm font-medium text-gray-700">
    DXCC Entity
  </label>
  <input
    type="text"
    id="dxccEntity"
    value={dxccEntity || ''}
    onChange={(e) => setDxccEntity(e.target.value)}
    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
  />
</div>

<div>
  <label htmlFor="contactCount" className="block text-sm font-medium text-gray-700">
    Contact Count
  </label>
  <input
    type="number"
    id="contactCount"
    value={contactCount}
    onChange={(e) => setContactCount(Number(e.target.value))}
    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
  />
</div>





              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Updating...' : 'Update Activation'}
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
};

export default EditListing;
