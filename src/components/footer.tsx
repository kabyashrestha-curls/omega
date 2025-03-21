"use client";
import React from 'react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-400 py-4">
      <div className="container mx-auto text-center">
      <p className={` text-xs`}>
  &copy; {new Date().getFullYear()} 
  <span className="text-red-600 pl-2">OM</span>
  <span className="text-white">E</span>
  <span className="text-blue-600">GA</span> 
</p>

      </div>
    </footer>
  );
}
