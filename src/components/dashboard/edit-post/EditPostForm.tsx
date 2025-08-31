// components/EditListingForm.tsx
"use client";
import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';


interface EditListingFormProps {
  title: string;
  description: string;

 
  setTitle: (title: string) => void;
  setDescription: (desc: string) => void;

}

const EditListingForm: React.FC<EditListingFormProps> = ({
  title,
  description,

 
  setTitle,
  setDescription,
 
}) => {
  

  

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate location before submitting
    

    // Proceed with form submission
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
   
    // Add other form data here

    // Submit the form (e.g., send form data to API)
  };

  return (
    <form onSubmit={handleSubmit} className="flex-1 space-y-6">
      <div>
        <label htmlFor="title" className="block text-lg font-medium mb-2">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          required
        />
      </div>


     
    </form>
  );
};

export default EditListingForm;
