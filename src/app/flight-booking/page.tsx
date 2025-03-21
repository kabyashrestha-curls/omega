// app/page.tsx

import FlightBooking from '../../components/FlightBookingContent';

import React, { Suspense } from 'react';


export default function HomePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
    <div className="container mx-auto p-4">
    
      <FlightBooking />
    </div>
    </Suspense>
  );
}
