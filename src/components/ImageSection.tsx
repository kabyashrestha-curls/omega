"use client"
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
    <div className="relative mb-0">
      {galleryItems.length > 0 ? (
        <ImageGallery
          items={galleryItems}
          showThumbnails
          showFullscreenButton
          showPlayButton={false}
          autoPlay={false}
          slideInterval={5000}
          onScreenChange={handleScreenChange}
          additionalClass={`my-custom-gallery ${
            isFullscreen ? "fullscreen" : ""
          }`}
          renderItem={(item) => {
            const isHeic = item.original.toLowerCase().endsWith('.heic');
          
            return (
              <div
                className={`relative w-full bg-slate-200 ${
                  isFullscreen ? "h-screen" : "h-[340px] lg:h-[calc(100vh-170px)]"
                }`}
              >
                {isHeic ? (
                  <img
                    src={item.original}
                    alt={title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                ) : (
                  <Image
                    src={item.original}
                    alt={title}
                    layout="fill"
                    objectFit="cover"
                    quality={100}
                    priority
                  />
                )}
              </div>
            );
          }}
          
        />
      ) : (
        <p className="text-center text-gray-500">No images available</p>
      )}
      <h1 className="relative bg-slate-100 text-3xl font-bold text-slate-700  bg-opacity-75 px-6 py-3 mx-auto pt-5 ">
        {title}
      </h1>
    </div>
  );
};

export default ImageSection;
