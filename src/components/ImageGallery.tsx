import React, { useState } from 'react';

interface ImageGalleryProps {
  images: { original: string; thumbnail: string }[];
  onRemoveImage?: (index: number) => void;
  onRearrangeImages?: (newImages: { original: string; thumbnail: string }[]) => void;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, onRemoveImage, onRearrangeImages }) => {
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggingIndex(index);
  };

  const handleDragEnter = (index: number) => {
    if (draggingIndex !== null && draggingIndex !== index) {
      const updatedImages = [...images];
      const [movedImage] = updatedImages.splice(draggingIndex, 1);
      updatedImages.splice(index, 0, movedImage);
      onRearrangeImages && onRearrangeImages(updatedImages);
      setDraggingIndex(index);
    }
  };

  const handleDragEnd = () => {
    setDraggingIndex(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div className="mt-4 grid grid-cols-3 gap-2">
      {images.length === 0 && <p>No images available</p>}
      {images.map((image, index) => (
        <div
          key={index}
          className={`relative ${draggingIndex === index ? 'border-2 border-blue-500' : ''}`}
          draggable
          onDragStart={() => handleDragStart(index)}
          onDragEnter={() => handleDragEnter(index)}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <img
            src={image.original}
            alt={`Image ${index + 1}`}
            className="w-full h-full object-cover rounded"
          />
          {onRemoveImage && (
            <button
              type="button"
              onClick={() => onRemoveImage(index)}
              className="absolute top-1 right-1 text-red-500 bg-white rounded-full p-1"
            >
              &times;
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default ImageGallery;
