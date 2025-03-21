// context/BookingContext.tsx
"use client"
import React, { createContext, useContext, ReactNode } from 'react';

interface BookingContextType {
  price?: string;
  duration?: string;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

export const BookingProvider: React.FC<{ value: BookingContextType; children: ReactNode }> = ({ value, children }) => {
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
};
