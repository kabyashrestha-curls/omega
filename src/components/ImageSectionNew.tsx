"use client";

import { useState } from "react";
import ImageGallery from "react-image-gallery";
import Image from "next/image";

interface ImageSectionProps {
  images: { original: string; thumbnail: string }[];
  title: string;
}

const ImageSection: React.FC<ImageSectionProps> = ({ images, title }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Transform images for the gallery
  const galleryItems = images.map((image) => ({
    original: image.original,
    thumbnail: image.thumbnail,
  }));

  // Handle screen change event
  const handleScreenChange = (fullscreen: boolean) => {
    setIsFullscreen(fullscreen);
  };

  return (
    <div className="relative mb-6">
      {galleryItems.length > 0 ? (
        <ImageGallery
          items={galleryItems}
          showThumbnails
          showFullscreenButton
          showPlayButton={false}
          autoPlay={false}
          slideInterval={5000}
          onScreenChange={handleScreenChange}
          additionalClass={`my-custom-gallery ${isFullscreen ? "fullscreen" : ""}`}
          renderItem={(item) => (
            <div
              className={`relative w-full ${isFullscreen ? "h-screen" : "h-[340px] sm:h-[480px] md:h-[640px]"}`}
            >
              <Image
                src={item.original}
                alt={title}
                layout="fill"
                objectFit="cover"
                quality={100}
                priority
              />
            </div>
          )}
        />
      ) : (
        <p className="text-center text-gray-500">No images available</p>
      )}

      {/* Title with responsive padding */}
      <h1 className="absolute top-0 left-0 right-0 text-3xl font-bold text-slate-700 bg-opacity-75 px-6 py-3 mx-auto pt-10 md:top-1/2 md:left-1/2 md:transform md:-translate-x-1/2 md:-translate-y-1/2">
        {title}
      </h1>
    </div>
  );
};

export default ImageSection;
