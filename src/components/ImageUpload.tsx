import React from 'react';

interface ImageUploadProps {
  imagePreviews: string[];
  handleImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSlideClick: (index: number) => void;
  removeImage: (index: number) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ imagePreviews, handleImageChange, handleSlideClick, removeImage }) => (
  <div>
    <label htmlFor="images" className="block text-lg font-medium mb-2">Upload New Images</label>
    <input type="file" multiple onChange={handleImageChange} />
    {imagePreviews.length > 0 && (
      <div className="mt-4">
        <h2 className="text-lg font-medium">Image Previews:</h2>
        <div className="grid grid-cols-3 gap-4">
          {imagePreviews.map((preview, index) => (
            <div key={index} className="relative my-4">
              <button
                type="button"
                aria-label={`Go to Slide ${index + 1}`}
                className="image-gallery-thumbnail"
                onClick={() => handleSlideClick(index)}
              >
                <img className="image-gallery-thumbnail-image" src={preview} alt={`Thumbnail ${index}`} />
              </button>
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded-lg z-10"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
);

export default ImageUpload;
