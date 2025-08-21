"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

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

interface BookmarkContextType {
  bookmarkedProperties: Property[];
  isBookmarked: (propertyId: number) => boolean;
  addBookmark: (property: Property) => void;
  removeBookmark: (propertyId: number) => void;
  toggleBookmark: (property: Property) => void;
  clearBookmarks: () => void;
  bookmarkCount: number;
}

const BookmarkContext = createContext<BookmarkContextType | undefined>(undefined);

export const useBookmarks = () => {
  const context = useContext(BookmarkContext);
  if (!context) {
    throw new Error('useBookmarks must be used within a BookmarkProvider');
  }
  return context;
};

interface BookmarkProviderProps {
  children: React.ReactNode;
}

const STORAGE_KEY = 'omega-property-bookmarks';

export const BookmarkProvider: React.FC<BookmarkProviderProps> = ({ children }) => {
  const [bookmarkedProperties, setBookmarkedProperties] = useState<Property[]>([]);

  // Load bookmarks from localStorage on mount
  useEffect(() => {
    try {
      const savedBookmarks = localStorage.getItem(STORAGE_KEY);
      if (savedBookmarks) {
        const parsed = JSON.parse(savedBookmarks);
        setBookmarkedProperties(parsed);
      }
    } catch (error) {
      console.error('Error loading bookmarks from localStorage:', error);
    }
  }, []);

  // Save bookmarks to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarkedProperties));
    } catch (error) {
      console.error('Error saving bookmarks to localStorage:', error);
    }
  }, [bookmarkedProperties]);

  const isBookmarked = (propertyId: number): boolean => {
    return bookmarkedProperties.some(property => property.id === propertyId);
  };

  const addBookmark = (property: Property) => {
    setBookmarkedProperties(prev => {
      if (prev.some(p => p.id === property.id)) {
        return prev; // Already bookmarked
      }
      return [...prev, property];
    });
  };

  const removeBookmark = (propertyId: number) => {
    setBookmarkedProperties(prev => 
      prev.filter(property => property.id !== propertyId)
    );
  };

  const toggleBookmark = (property: Property) => {
    if (isBookmarked(property.id)) {
      removeBookmark(property.id);
    } else {
      addBookmark(property);
    }
  };

  const clearBookmarks = () => {
    setBookmarkedProperties([]);
  };

  const value: BookmarkContextType = {
    bookmarkedProperties,
    isBookmarked,
    addBookmark,
    removeBookmark,
    toggleBookmark,
    clearBookmarks,
    bookmarkCount: bookmarkedProperties.length,
  };

  return (
    <BookmarkContext.Provider value={value}>
      {children}
    </BookmarkContext.Provider>
  );
};
