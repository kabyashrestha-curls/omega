import React, { useState } from "react";

const DxHero = () => {
  const images = [
    "/uploads/Coquelicots.JPG", 
    "/uploads/Framboisiers069.JPG",
    "/uploads/Framboisiers133.JPG",
    "/uploads/Photo-II-OB-3040-002.JPG",
    "/uploads/Photos-OB-3040-X-005.JPG",
    "/uploads/143.JPG",
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleThumbnailClick = (index: number) => {
    setCurrentImageIndex(index);
  };

  return (
    <div className="min-h-screen bg-gray-100 ">
      <div className="max-w-7xl mx-auto bg-white shadow-lg  ">
        
        {/* Full-width Image Display */}
        <div className="relative w-full h-96 overflow-hidden mb-0">
          <img
            src={images[currentImageIndex]}
            alt={`Main Image ${currentImageIndex + 1}`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Thumbnails at Bottom */}
        <div className="flex justify-center gap-4 mt-0 py-2">
          {images.map((image, index) => (
            <div
              key={index}
              className="cursor-pointer relative"
              onClick={() => handleThumbnailClick(index)}
            >
              <img
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className={`w-20 h-20 object-cover rounded-lg border-2 ${
                  currentImageIndex === index ? "border-blue-500" : "border-transparent"
                } hover:border-blue-500 transition-all`}
              />
            </div>
          ))}
        </div>
        
      </div>
    </div>
  );
};

export default DxHero;
