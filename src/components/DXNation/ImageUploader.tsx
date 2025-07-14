import React, { useState, useEffect } from 'react';

interface ImageUploaderProps {
  images: File[];
  setImages: React.Dispatch<React.SetStateAction<File[]>>;
  imagePreviews: { [key: string]: string };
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

  const removeImage = (index: number) => {
    const imageToRemove = images[index];
    const newImages = images.filter((_, i) => i !== index);
    const newPreviews = { ...imagePreviews };
    delete newPreviews[imageToRemove.name];
    const newProgress = { ...uploadProgress };
    delete newProgress[imageToRemove.name];

    setImages(newImages);
    setImagePreviews(newPreviews);
    setUploadProgress(newProgress);
  };

  const uploadImage = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/upload-image');

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const progress = (event.loaded / event.total) * 100;
        setUploadProgress((prev) => ({
          ...prev,
          [file.name]: progress,
        }));
      }
    };

    xhr.onload = () => {
      if (xhr.status !== 200) {
        console.error('Failed to upload image');
      }
    };

    xhr.onerror = () => {
      console.error('Error uploading image');
    };

    xhr.send(formData);
  };

  const handleHEICPreview = async (file: File): Promise<{ previewURL: string; convertedFile: File } | null> => {
    const isHEIC =
      file.type === 'image/heic' ||
      file.type === 'image/heif' ||
      file.name.toLowerCase().endsWith('.heic') ||
      file.name.toLowerCase().endsWith('.heif');

    if (isHEIC) {
      try {
        const { default: heic2any } = await import('heic2any');
        const result = await heic2any({ blob: file, toType: 'image/jpeg' });
        const newName = file.name.replace(/\.(heic|heif)$/i, '.jpg');

        const blob = Array.isArray(result) ? result[0] : result;
        const previewURL = URL.createObjectURL(blob);
        const convertedFile = new File([blob], newName, {
          type: 'image/jpeg',
          lastModified: Date.now(),
        });

        return { previewURL, convertedFile };
      } catch (error) {
        console.error('Error converting HEIC file:', error);
        return null;
      }
    }

    const previewURL = URL.createObjectURL(file);
    return { previewURL, convertedFile: file };
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newPreviews: { [key: string]: string } = {};

    for (const file of files) {
      const result = await handleHEICPreview(file);
      if (!result) continue;

      const { previewURL, convertedFile } = result;

      // Prevent duplicates *after* conversion
      if (images.some(img => img.name === convertedFile.name)) continue;

      newPreviews[convertedFile.name] = previewURL;
      setImages((prev) => [...prev, convertedFile]);
      uploadImage(convertedFile);
    }

    setImagePreviews((prev) => ({ ...prev, ...newPreviews }));
  };

  const handleDragStart = (index: number) => setDragIndex(index);

  const handleDrop = (index: number) => {
    if (dragIndex === null) return;
    const reordered = [...images];
    const [dragged] = reordered.splice(dragIndex, 1);
    reordered.splice(index, 0, dragged);
    setImages(reordered);
    setDragIndex(null);
  };

  useEffect(() => {
    return () => {
      Object.values(imagePreviews).forEach((preview) => {
        URL.revokeObjectURL(preview);
      });
    };
  }, [imagePreviews]);

  return (
    <div className="flex flex-col space-y-2">
      <label className="block text-lg font-medium text-gray-700" htmlFor="images">
        Add Images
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
