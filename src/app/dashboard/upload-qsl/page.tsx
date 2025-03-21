// pages/upload-qsl.tsx

import ImageUploadForm from "@/components/ImageUploadForm";  // Adjust the path if needed
import React from "react";

const UploadQSL: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-3xl font-bold text-center mb-6">Upload QSL Card</h1>
        <ImageUploadForm />
      </div>
    </div>
  );
};

export default UploadQSL;
