"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import FormInput from "../../../components/DXNation/FormInput";
import ImageUploader from "../../../components/DXNation/ImageUploader";
import LocationSection from "../../../components/DXNation/LocationSection";
import "ol/ol.css";

const QuillEditor = dynamic(() => import("../../../components/QuillEditor"), {
  ssr: false,
});

const AddDXNation: React.FC = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [searchLocation, setSearchLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [operatorCallsign, setOperatorCallsign] = useState("");
  const [dxccEntity, setDxccEntity] = useState("");
  const [bandFrequencies, setBandFrequencies] = useState<string[]>([]);
  const [contactCount, setContactCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<{ [key: string]: string }>(
    {}
  );
  const router = useRouter();

  const generateSlug = (title: string): string =>
    title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .slice(0, 50);

  const handleAddFrequency = () => {
    setBandFrequencies([...bandFrequencies, ""]);
  };

  const handleFrequencyChange = (index: number, value: string) => {
    const updatedFrequencies = [...bandFrequencies];
    updatedFrequencies[index] = value;
    setBandFrequencies(updatedFrequencies);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Title is required", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }
  
    const slug = generateSlug(title);
    const formData = new FormData();
    setLoading(true);
  
    // Append basic fields
    formData.append("title", title);
    formData.append("slug", slug);
    if (startDate) formData.append("activation_date", startDate);
    if (endDate) formData.append("end_date", endDate);
    if (description) formData.append("description", description);
    if (searchLocation) formData.append("address", searchLocation);
    if (latitude !== null && longitude !== null) {
      formData.append("latitude", latitude.toString());
      formData.append("longitude", longitude.toString());
    }
  
    // Append additional fields
    if (operatorCallsign) formData.append("operator_callsign", operatorCallsign);
    if (dxccEntity) formData.append("dxcc_entity", dxccEntity);
    if (contactCount !== null) formData.append("contact_count", contactCount.toString());
  
    bandFrequencies.forEach((frequency, index) => {
      if (frequency) formData.append(`band_frequencies[${index}]`, frequency);
    });
  
    // Append images
console.log("Images selected:", images);
if (images.length === 0) {
  console.log("No images selected, using default image");
  formData.append("images", "/uploads/default-project-image.jpg");
} else {
  images.forEach((image, index) => {
    console.log(`Appending image [${index}]:`, image.name);
    formData.append("images", image);
  });
}
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("/api/add-dxnation", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
  
      setLoading(false);
      if (res.ok) {
        toast.success("DX Nation added successfully", {
          position: "top-right",
          autoClose: 3000,
        });
        router.push("/dashboard/manage-dxnations");
      } else {
        toast.error("Failed to add DX Nation, please try again", {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } catch (error) {
      setLoading(false);
      console.error("Error adding DX Nation:", error);
      toast.error("Failed to add DX Nation, please try again", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };
  
  

  return (
    <div className="container mx-auto px-4 py-8 bg-gray-100 rounded-lg shadow-lg">
      <ToastContainer />
      <h1 className="text-3xl font-bold mb-8 text-center">Add New Activation</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <div className="grid grid-cols-1 gap-6">
              <FormInput
                id="title"
                label="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter Activation title"
                required
              />
              <div>
                <label className="block text-lg font-medium mb-2 text-gray-700">
                  Description
                </label>
                <div className="bg-white rounded-lg shadow-md">
                  <QuillEditor onChange={setDescription} />
                </div>
              </div>
              <LocationSection
                latitude={latitude}
                longitude={longitude}
                setLatitude={setLatitude}
                setLongitude={setLongitude}
                handleLocationSelect={(lat, lon) => {
                  setLatitude(lat);
                  setLongitude(lon);
                }}
                handleSearchLocationChange={setSearchLocation}
              />
            </div>
          </div>
          <div className="md:col-span-1">
            <div className="mb-4">
              <ImageUploader
                images={images}
                setImages={setImages}
                imagePreviews={imagePreviews}
                setImagePreviews={setImagePreviews}
              />
              <FormInput
                id="startDate"
                label="Start Date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
              <FormInput
                id="endDate"
                label="End Date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
              <FormInput
                id="operatorCallsign"
                label="Operator Callsign"
                value={operatorCallsign}
                onChange={(e) => setOperatorCallsign(e.target.value)}
                placeholder="Enter operator callsign"
              />
              <FormInput
                id="dxccEntity"
                label="DXCC Entity"
                value={dxccEntity}
                onChange={(e) => setDxccEntity(e.target.value)}
                placeholder="Enter DXCC entity"
              />
              <div>
                <label className="block text-lg font-medium mb-2 text-gray-700">
                  Band Frequencies
                </label>
                {bandFrequencies.map((frequency, index) => (
                  <div key={index} className="flex items-center space-x-2 mb-2">
                    <FormInput
                      id={`frequency-${index}`}
                      label=""
                      value={frequency}
                      onChange={(e) => handleFrequencyChange(index, e.target.value)}
                      placeholder="Enter frequency"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  className="px-4 py-2 bg-green-500 text-white font-bold rounded-lg shadow-md"
                  onClick={handleAddFrequency}
                >
                  Add Frequency
                </button>
              </div>
              <FormInput
                id="contactCount"
                label="Contact Count"
                type="number"
                value={contactCount?.toString() || ""}
                onChange={(e) => setContactCount(parseInt(e.target.value))}
                placeholder="Enter contact count"
              />
            </div>
          </div>
        </div>
        <button
          type="submit"
          className={`mt-4 px-4 py-2 bg-blue-500 text-white font-bold rounded-lg shadow-md ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          {loading ? "Adding..." : "Add DX Nation"}
        </button>
      </form>
    </div>
  );
};

export default AddDXNation;
