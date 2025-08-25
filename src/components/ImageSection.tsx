"use client";
import { useState } from "react";
import ImageGallery from "react-image-gallery";
import Image from "next/image";

interface ImageSectionProps {
  images: { original: string; thumbnail: string }[];
  title: string;
  bookmarkButton?: React.ReactNode;
  reportButton?: React.ReactNode;
}

const ImageSection: React.FC<ImageSectionProps> = ({ images, title, bookmarkButton, reportButton }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const galleryItems = images.map((image) => ({
    original: image.original,
    thumbnail: image.thumbnail,
  }));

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
          additionalClass={`my-custom-gallery ${isFullscreen ? "fullscreen" : ""
            }`}
          renderItem={(item) => {
            const isHeic = item.original.toLowerCase().endsWith(".heic");

            return (
              <div
                className={`relative w-full bg-slate-200 ${isFullscreen ? "h-screen" : "h-[340px] lg:h-[calc(100vh-170px)]"
                  }`}
              >
                <Image
                  src={item.original}
                  alt={title}
                  layout="fill"
                  objectFit="cover"
                  quality={100}
                  priority
                  unoptimized={isHeic} // ← key part for .HEIC files
                />
              </div>
            );
          }}
        />
      ) : (
        <p className="text-center text-gray-500">No images available</p>
      )}
      <div className="relative bg-slate-100 px-6 py-3">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-slate-700">{title}</h1>
          <div className="flex items-center gap-3">
            {bookmarkButton}
            {reportButton}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageSection;
