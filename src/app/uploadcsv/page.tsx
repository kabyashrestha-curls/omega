"use client";

import React, { useState } from "react";
import Papa from "papaparse";
import axios from "axios";

// Define a type for a single CSV row
interface CsvRow {
  title: string;
  latitude: number;
  longitude: number;
  category: string;
  description: string;
  phone_number: string;
  website_link: string;
  score: number;
  image_url: string; // Single image URL field in CSV
  elevation: number; // Add elevation field
}

const CsvUploader: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [imageStatus, setImageStatus] = useState<string | null>(null);

  // Handle file selection
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFile(event.target.files[0]);
      setStatus(null); // Reset status on new file selection
    }
  };

  // Function to download and upload an image
  // Function to download and upload an image
  const downloadAndUploadImage = async (imageUrl: string): Promise<string | null> => {
    try {
      setImageStatus(`Processing image: ${imageUrl}`);
  
      // Download the image
      const response = await axios.get(imageUrl, {
        responseType: "arraybuffer",
        headers: { Accept: "image/*" },
      });
  
      // Create a Blob from the image data
      const imageBlob = new Blob([response.data], { type: response.headers["content-type"] || "image/jpeg" });
  
      // Prepare FormData for upload
      const formData = new FormData();
      formData.append("file", imageBlob, "uploaded-image.jpg");
  
      // Upload the image to your server
      const uploadResponse = await axios.post("/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
  
      if (uploadResponse.data.success) {
        const uploadedImageUrl = uploadResponse.data.fileUrl;
        console.log("Image uploaded successfully:", uploadedImageUrl); // Debug log
        setImageStatus(`Image uploaded: ${uploadedImageUrl}`);
        return uploadedImageUrl; // Return the uploaded image URL
      } else {
        console.error("Image upload failed: No success field in response:", uploadResponse.data);
        setImageStatus("Failed to upload image.");
        return null;
      }
    } catch (error) {
      console.error("Error processing image:", error);
      setImageStatus("Failed to process an image.");
      return null;
    }
  };
  
  
  const handleUpload = async () => {
    if (!file) {
      setStatus("Please select a CSV file to upload.");
      return;
    }
  
    setStatus("Parsing CSV file...");
  
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        const rows: CsvRow[] = results.data as CsvRow[];
  
        if (rows.length === 0) {
          setStatus("The CSV file is empty or invalid.");
          return;
        }
  
        // Process rows and handle image upload
        setStatus("Processing CSV data...");
        for (const row of rows) {
          if (row.image_url) {
            const uploadedImageUrl = await downloadAndUploadImage(row.image_url); // Process single image URL
            if (uploadedImageUrl) {
              console.log("Replacing image URL in row:", uploadedImageUrl); // Debug log
              row.image_url = uploadedImageUrl; // Replace with uploaded image URL
            } else {
              row.image_url = 'https://ktmguide.com.np/uploads/default-project-image.jpg'; // Default image URL if upload fails
            }
          }
        }
  
        try {
          // Convert single image URL to an array before sending to the server
          const updatedRows = rows.map(row => ({
            ...row,
            image_url: [row.image_url] // Ensure image_url is an array of strings
          }));
  
          console.log("Sending to backend:", updatedRows); // Debug log
  
          // Submit the processed data to the server, with updated image URLs as arrays
          const response = await axios.post("/api/upload-csv-listings", { listings: updatedRows });
  
          if (response.data.success) {
            setStatus("CSV data uploaded successfully!");
          } else {
            setStatus("Error uploading data to the server.");
          }
        } catch (error) {
          console.error("Error uploading data:", error);
          setStatus("Error uploading data to the server.");
        }
      },
      error: (error) => {
        console.error("Error parsing CSV file:", error);
        setStatus("Failed to parse the CSV file.");
      },
    });
  };

  
  
  return (
    <div className="csv-uploader">
      <h2>Upload CSV File</h2>
      <input type="file" accept=".csv" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={!file}>
        Upload to Database
      </button>
      {status && <p>{status}</p>}
      {imageStatus && <p>{imageStatus}</p>}
    </div>
  );
};

export default CsvUploader;
