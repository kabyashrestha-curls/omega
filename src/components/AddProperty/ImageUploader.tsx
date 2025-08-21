import React, { useState, useEffect } from 'react';
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface ImageUploaderProps {
  images: File[];
  setImages: React.Dispatch<React.SetStateAction<File[]>>;
  imagePreviews: { [key: string]: string }; // Store previews by file name
  setImagePreviews: React.Dispatch<React.SetStateAction<{ [key: string]: string }>>;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({
  images,
  setImages,
  imagePreviews,
  setImagePreviews,
}) => {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});

  // Remove an image and its progress at the specified index
  const removeImage = (index: number) => {
    const imageToRemove = images[index];
    const newImages = images.filter((_, i) => i !== index);

    // Create a new preview object without the removed image's preview
    const newPreviews = { ...imagePreviews };
    delete newPreviews[imageToRemove.name];

    setImages(newImages);
    setImagePreviews(newPreviews);

    // Remove progress tracking for the removed file
    const newProgress = { ...uploadProgress };
    delete newProgress[imageToRemove.name];
    setUploadProgress(newProgress);
  };

  // Handle image upload with progress tracking
  const uploadImage = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file); // Change 'image' to 'file'
  
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/upload-image');
  
    // Track upload progress
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const progress = (event.loaded / event.total) * 100;
        setUploadProgress((prevProgress) => ({
          ...prevProgress,
          [file.name]: progress,
        }));
      }
    };
  
    xhr.onload = () => {
      if (xhr.status === 200) {
        setImages((prevImages) => [...prevImages, file]);
      } else {
        console.error('Failed to upload image');
      }
    };
  
    xhr.onerror = () => {
      console.error('Error uploading image');
    };
  
    xhr.send(formData);
  };

  // Convert HEIC files to a supported format (e.g., JPEG/PNG)
  const handleHEICPreview = async (file: File) => {
    if (file.type === 'image/heic' || file.type === 'image/heif') {
      try {
        const { default: heic2any } = await import('heic2any');
        const heicFiles = await heic2any({ blob: file, toType: 'image/jpeg' });
  
        // Check if heicFiles is an array, then access the first item
        if (Array.isArray(heicFiles)) {
          const previewURL = URL.createObjectURL(heicFiles[0]);
  
          // Convert the Blob to a File object with a name and lastModified date
          const convertedFile = new File([heicFiles[0]], file.name, { type: 'image/jpeg', lastModified: Date.now() });
  
          return { previewURL, convertedFile };
        }
  
        // If it's not an array, it must be a single Blob
        const previewURL = URL.createObjectURL(heicFiles);
        const convertedFile = new File([heicFiles], file.name, { type: 'image/jpeg', lastModified: Date.now() });
  
        return { previewURL, convertedFile };
      } catch (error) {
        console.error('Error converting HEIC file:', error);
      }
    }
    return { previewURL: URL.createObjectURL(file), convertedFile: file }; // For non-HEIC files, return the default object URL and file
  };
  

  // Handle adding new images and previews
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const allowedTypes = ["image/jpeg", "image/png", "image/gif"]; // HEIC removed

    const validFiles = files.filter((file) => {
      if (!allowedTypes.includes(file.type)) {
        toast.error(
          `File type ${file.type} not supported. Please upload JPG, PNG, or GIF.`,
          { position: "top-right", autoClose: 3000 }
        );
        return false;
      }
      return true;
    });

    setImages([...images, ...validFiles]);
    validFiles.forEach((file) => {
      const previewURL = URL.createObjectURL(file);
      setImagePreviews((prev) => ({ ...prev, [file.name]: previewURL }));
    });
  };

  // Handle the start of dragging
  const handleDragStart = (index: number) => setDragIndex(index);

  // Handle dropping an image into a new position
  const handleDrop = (index: number) => {
    if (dragIndex === null) return;

    const reorderedImages = [...images];
    const [draggedImage] = reorderedImages.splice(dragIndex, 1);
    reorderedImages.splice(index, 0, draggedImage);

    setImages(reorderedImages);
    setDragIndex(null);
  };

  // Clean up object URLs on unmount or preview change
  useEffect(() => {
    return () => {
      Object.values(imagePreviews).forEach((preview) => {
        URL.revokeObjectURL(preview);
      });
    };
  }, [imagePreviews]);

  return (
    <div className="flex flex-col space-y-2">
      <label className="block text-lg font-medium  text-gray-700" htmlFor="images">
        Add Images<span className="text-red-500">*</span>
      </label>
      <input
        id="images"
        type="file"
        multiple
        accept="image/*"
        onChange={handleImageChange}
        className="w-full text-gray-700 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <div className="mt-2 grid grid-cols-3 gap-2">
        {images.map((file, index) => (
          <div
            key={file.name}
            className="relative"
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(index)}
          >
            <img
              src={imagePreviews[file.name]}
              alt={`Preview ${index + 1}`}
              className="w-full h-full object-cover rounded-md border-2 border-gray-200"
            />
            <button
              type="button"
              onClick={() => removeImage(index)}
              className="absolute top-1 right-1 text-red-500 bg-white rounded-full p-1 shadow-lg"
            >
              &times;
            </button>
            {uploadProgress[file.name] !== undefined && uploadProgress[file.name] < 100 && (
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <span className="text-white font-semibold">
                  {Math.round(uploadProgress[file.name])}%
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageUploader;
