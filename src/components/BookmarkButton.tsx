"use client";

import React, { useState } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { useBookmarks } from '@/context/BookmarkContext';
import { useAuth } from '@/context/AuthContext';
import { trackPropertyBookmark } from '@/utils/analytics';

interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
  location: string;
  area: number;
  images: string[];
  slug: string;
  category?: string;
  property_type?: string;
  transaction_type?: string;
}

interface BookmarkButtonProps {
  property: Property;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

const BookmarkButton: React.FC<BookmarkButtonProps> = ({
  property,
  size = 'md',
  showText = false,
  className = ''
}) => {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { isLoggedIn } = useAuth();
  const [isAnimating, setIsAnimating] = useState(false);

  const bookmarked = isBookmarked(property.id);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Add animation effect
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);

    // Track the bookmark action
    const action = bookmarked ? 'remove' : 'save';
    trackPropertyBookmark(property.id.toString(), action);

    toggleBookmark(property);
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'w-6 h-6 text-xs';
      case 'lg':
        return 'w-12 h-12 text-lg';
      default:
        return 'w-8 h-8 text-sm';
    }
  };

  const getIconSize = () => {
    switch (size) {
      case 'sm':
        return 'h-3 w-3';
      case 'lg':
        return 'h-5 w-5';
      default:
        return 'h-4 w-4';
    }
  };

  if (!isLoggedIn) return null;
  return (
    <button
      onClick={handleClick}
      className={`
        ${getSizeClasses()}
        ${bookmarked
          ? 'bg-red-500 text-white hover:bg-red-600'
          : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-300'
        }
        ${isAnimating ? 'scale-110' : 'scale-100'}
        ${showText ? 'px-3 py-1.5 w-auto' : 'p-1.5 rounded-full'}
        flex items-center justify-center gap-2
        transition-all duration-300 ease-in-out
        shadow-sm hover:shadow-md
        focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50
        ${className}
      `}
      title={bookmarked ? 'Remove from favorites' : 'Add to favorites'}
      aria-label={bookmarked ? 'Remove from favorites' : 'Add to favorites'}
    >
      {bookmarked ? (
        <FaHeart className={`${getIconSize()} text-white`} />
      ) : (
        <FaRegHeart className={`${getIconSize()}`} />
      )}

      {showText && (
        <span className="font-medium text-sm">
          {bookmarked ? 'Saved' : 'Save'}
        </span>
      )}
    </button>
  );
};

export default BookmarkButton;
