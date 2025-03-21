import React, { useMemo, useState, useEffect } from 'react';
import ImageGallery from '@/components/ImageGallery';

interface ImageUploaderProps {
  images: File[];
  currentImageUrls: string[];
  onImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveImage: (index: number) => void;
  onRearrangeImages: (newImages: { original: string; thumbnail: string }[]) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({
  images,
  currentImageUrls,
  onImageChange,
  onRemoveImage,
  onRearrangeImages,
}) => {
  const [uploadingImages, setUploadingImages] = useState<{ [key: string]: number }>({});

  const newImagePreviews = useMemo(() => {
    return images.map((image) => ({
      original: URL.createObjectURL(image),
      thumbnail: URL.createObjectURL(image),
    }));
  }, [images]);

  const currentImagePreviews = useMemo(() => {
    return currentImageUrls.map((url) => ({
      original: url,
      thumbnail: url,
    }));
  }, [currentImageUrls]);

  const allPreviews = useMemo(() => [...currentImagePreviews, ...newImagePreviews], [
    currentImagePreviews,
    newImagePreviews,
  ]);

  // Cleanup object URLs when previews change
  useEffect(() => {
    return () => {
      // Clean up object URLs for new image previews when component unmounts
      newImagePreviews.forEach((preview) => {
        URL.revokeObjectURL(preview.original);
      });
    };
  }, [newImagePreviews]);

  const handleImageUpload = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    const xhr = new XMLHttpRequest();

    xhr.open('POST', '/api/upload-image', true);

    // Track upload progress
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const percent = (event.loaded / event.total) * 100;
        setUploadingImages((prev) => ({
          ...prev,
          [file.name]: percent,
        }));
      }
    };

    xhr.onload = () => {
      if (xhr.status === 200) {
        // Simulate server response with image URL
        const { imageUrl } = JSON.parse(xhr.responseText);

        // After upload, reset progress
        setUploadingImages((prev) => {
          const updatedProgress = { ...prev };
          delete updatedProgress[file.name]; // Remove the image from uploading state
          return updatedProgress;
        });

        // Add the new image URL to the state if needed
        // This logic is not shown in your code but can be handled here
      }
    };

    xhr.onerror = () => {
      alert('Upload failed');
      setUploadingImages((prev) => {
        const updatedProgress = { ...prev };
        delete updatedProgress[file.name];
        return updatedProgress;
      });
    };

    xhr.send(formData);
  };

  useEffect(() => {
    // Start uploading new images when they are added
    images.forEach((file) => {
      if (!uploadingImages[file.name]) {
        handleImageUpload(file);
      }
    });
  }, [images, uploadingImages]);

  return (
    <div>
      <label htmlFor="images" className="block text-lg font-medium mb-2">
        Upload New Images
      </label>
      <input
        type="file"
        multiple
        accept="image/*"
        onChange={onImageChange}
        className="border border-gray-300 p-2 rounded-md"
      />
      {allPreviews.length > 0 && (
        <p className="text-sm text-gray-600">{allPreviews.length} image(s) selected</p>
      )}

      <ImageGallery
        images={currentImageUrls.map((url) => ({ original: url, thumbnail: url }))}
        onRemoveImage={onRemoveImage}
        onRearrangeImages={onRearrangeImages}
      />
    </div>
  );
};

export default ImageUploader;
