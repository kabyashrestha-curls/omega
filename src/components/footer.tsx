"use client";
import React from 'react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-400 py-4">
      <div className="container mx-auto text-center">
      <p className={` text-xs`}>
  &copy; {new Date().getFullYear()} 
  <span className="text-slate-400 pl-2 semi-bold">OMEGA</span>

</p>

      </div>
    </footer>
  );
}
