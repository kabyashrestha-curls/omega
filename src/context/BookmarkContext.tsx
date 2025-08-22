"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';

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
  const { isLoggedIn } = useAuth();
  const [bookmarkedProperties, setBookmarkedProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);

  // Load bookmarks from backend when logged in
  useEffect(() => {
    if (!isLoggedIn) {
      setBookmarkedProperties([]);
      return;
    }
    setLoading(true);
    fetch('/api/bookmarks', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    })
      .then(res => res.json())
      .then(data => {
        // You may want to fetch full property details for each ID
        setBookmarkedProperties(data.bookmarks || []);
      })
      .catch(() => setBookmarkedProperties([]))
      .finally(() => setLoading(false));
  }, [isLoggedIn]);

  const isBookmarked = (propertyId: number): boolean => {
    return bookmarkedProperties.some(property => property.id === propertyId);
  };

  const addBookmark = async (property: Property) => {
    if (!isLoggedIn) return;
    await fetch('/api/bookmarks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ propertyId: property.id, action: 'add' }),
    });
    setBookmarkedProperties(prev => {
      if (prev.some(p => p.id === property.id)) return prev;
      return [...prev, property];
    });
  };

  const removeBookmark = async (propertyId: number) => {
    if (!isLoggedIn) return;
    await fetch('/api/bookmarks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ propertyId, action: 'remove' }),
    });
    setBookmarkedProperties(prev => prev.filter(property => property.id !== propertyId));
  };

  const toggleBookmark = async (property: Property) => {
    if (isBookmarked(property.id)) {
      await removeBookmark(property.id);
    } else {
      await addBookmark(property);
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
