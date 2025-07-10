// app/properties/[slug]/layout.tsx

import React from 'react';

export default function PropertyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white text-gray-800">
      {children}
    </div>
  );
}
