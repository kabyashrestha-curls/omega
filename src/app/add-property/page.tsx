"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import FormInput from "../../components/AddProperty/FormInput";
import ImageUploader from "../../components/AddProperty/ImageUploader";
import LocationSection from "../../components/AddProperty/LocationSection";
import Select from "react-select";
import YouTubeLinkInput from "../../components/AddProperty/YouTubeLink";

const QuillEditor = dynamic(() => import("../../components/AddProperty/QuillEditor"), { ssr: false });

const AddProperty: React.FC = () => {
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [transactionType, setTransactionType] = useState("");
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [searchLocation, setSearchLocation] = useState("");
  const [price, setPrice] = useState("");
  const [propertyArea, setPropertyArea] = useState("");
  const [areaUnit, setAreaUnit] = useState("Sq. Meter");
  const [videoLink, setVideoLink] = useState("");
  const [category, setCategory] = useState<any | null>(null);
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<{ label: string; value: string }[]>([]);
  const [categoryInput, setCategoryInput] = useState("");
  const [submitClicked, setSubmitClicked] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const router = useRouter();

  const convertToSqMeters = (value: number, unit: string) => {
    const conversions: { [key: string]: number } = {
      Ropani: 508.72,
      Anna: 31.8,
      Bigha: 6772.63,
      Kattha: 338.63,
      "Sq. Ft.": 0.092903,
      "Sq. Meter": 1,
    };
    return value * (conversions[unit] || 1);
  };

  useEffect(() => {
    const savedDescription = localStorage.getItem("propertyDescription");
    const savedAddress = localStorage.getItem("propertyAddress");
    if (savedDescription) setDescription(savedDescription);
    if (savedAddress) setSearchLocation(savedAddress);
  }, []);

  useEffect(() => {
    localStorage.setItem("propertyDescription", description);
  }, [description]);

  useEffect(() => {
    localStorage.setItem("propertyAddress", searchLocation);
  }, [searchLocation]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/get-categories-properties");
        const data = await res.json();
        if (res.ok && Array.isArray(data)) {
          setCategories(
            data.filter((cat) => cat.category).map((cat) => ({ label: cat.category, value: cat.category }))
          );
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  const handleCategoryChange = (selectedOption: any) => setCategory(selectedOption);

  const handleCreateNewCategory = (inputValue: string) => {
    if (!inputValue.trim()) return;
    if (!categories.some((cat) => cat.value.toLowerCase() === inputValue.toLowerCase())) {
      const newCategory = { label: inputValue, value: inputValue };
      setCategories([...categories, newCategory]);
      setCategory(newCategory);
    }
  };

  const handleCategoryKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && categoryInput.trim() !== "") {
      e.preventDefault();
      handleCreateNewCategory(categoryInput.trim());
      setCategoryInput("");
    }
  };

  const handleInputChange = (newValue: string) => setCategoryInput(newValue);

  const handleCategoryBlur = () => setCategoryInput("");

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitClicked(true);

    // Check required fields
    if (!title || !price || !latitude || !longitude || images.length === 0 || !category) {
      toast.error("Title, location, price, images, and category are required", { autoClose: 3000 });
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      setShowLoginModal(true); // Show modal instead of window.confirm
      return;
    }

    // Continue submission if logged in
    const areaInSqM = convertToSqMeters(Number(propertyArea), areaUnit);
    const formData = new FormData();
    setLoading(true);

    formData.append("title", title);
    formData.append("description", description);
    formData.append("propertyType", propertyType);
    formData.append("transactionType", transactionType);
    formData.append("price", price);
    formData.append("videoLink", videoLink);
    formData.append("category", category.value);
    formData.append("address", searchLocation);
    formData.append("latitude", latitude.toString());
    formData.append("longitude", longitude.toString());
    formData.append("propertyArea", areaInSqM.toString());
    images.forEach((img) => formData.append("images", img));

    try {
      const res = await fetch("/api/add-property", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      setLoading(false);
      if (res.ok) {
        toast.success("Property added successfully", { autoClose: 3000 });
        localStorage.removeItem("propertyDescription");
        localStorage.removeItem("propertyAddress");
        router.push("/dashboard/manage-properties");
      } else {
        toast.error("Failed to add property, please try again", { autoClose: 3000 });
      }
    } catch (error) {
      setLoading(false);
      console.error(error);
      toast.error("Failed to add property, please try again", { autoClose: 3000 });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-16 px-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl p-8 shadow-lg" style={{ boxShadow: "0 10px 30px rgba(0, 0, 139, 0.3)" }}>
        <ToastContainer />
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Add Property</h1>

        {/* Step Buttons */}
        <div className="flex justify-between items-center mb-4 bg-gray-50 p-2 rounded-lg shadow-sm">
          {[1, 2, 3].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setStep(num)}
              className={`flex-1 text-center py-2 rounded-md transition-colors duration-200 ${step === num ? "bg-blue-100 text-blue-700 font-semibold" : "text-gray-500 hover:bg-gray-100"}`}
            >
              Step {num}
            </button>
          ))}
        </div>

        <div className="h-px bg-gray-100 mb-6"></div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 1 */}
          {step === 1 && (
            <div className="space-y-4">
              <FormInput id="title" label="Title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter property title" className={submitClicked && !title ? "border-red-700" : ""} />
              {submitClicked && !title && <p className="text-red-700 text-sm mt-1">Title is required</p>}

              <ImageUploader images={images} setImages={setImages} imagePreviews={imagePreviews} setImagePreviews={setImagePreviews} />
              {submitClicked && images.length === 0 && <p className="text-red-700 text-sm mt-1">At least one image is required</p>}

              <label htmlFor="description" className="block text-lg font-medium text-gray-700">Description</label>
              <QuillEditor onChange={setDescription} initialContent={description} />
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <>
              <LocationSection latitude={latitude} longitude={longitude} setLatitude={setLatitude} setLongitude={setLongitude} handleLocationSelect={(lat, lon) => { setLatitude(lat); setLongitude(lon); }} handleSearchLocationChange={setSearchLocation} />
              {submitClicked && (!latitude || !longitude || !searchLocation) && <p className="text-red-700 text-sm mt-1">Address is required</p>}
            </>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="space-y-4">
              <FormInput id="price" label="Price" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Enter price" type="number" className={submitClicked && !price ? "border-red-700" : ""} />
              {submitClicked && !price && <p className="text-red-700 text-sm mt-1">Price is required</p>}

              <label className="block text-gray-700 font-medium text-lg">Property Type</label>
              <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)} className="w-full border rounded-lg px-3 py-2">
                <option value="" disabled>Select Property Type</option>
                <option value="Land">Land</option>
                <option value="House">House</option>
              </select>

              <label className="block text-gray-700 font-medium text-lg">Transaction Type</label>
              <select value={transactionType} onChange={(e) => setTransactionType(e.target.value)} className="w-full border rounded-lg px-3 py-2">
                <option value="" disabled>Select Transaction Type</option>
                <option value="For Sale">For Sale</option>
                <option value="For Lease">For Lease</option>
              </select>

              <label className="block text-gray-700 font-medium text-lg">Property Area</label>
              <div className="grid grid-cols-2 gap-4">
                <input type="number" value={propertyArea} onChange={(e) => setPropertyArea(e.target.value)} placeholder="Enter area" className="w-full border rounded-lg px-3 py-2" />
                <select value={areaUnit} onChange={(e) => setAreaUnit(e.target.value)} className="w-full border rounded-lg px-3 py-2">
                  <option value="Ropani">Ropani</option>
                  <option value="Anna">Anna</option>
                  <option value="Bigha">Bigha</option>
                  <option value="Kattha">Kattha</option>
                  <option value="Sq. Ft.">Sq. Ft.</option>
                  <option value="Sq. Meter">Sq. Meter</option>
                </select>
              </div>

              <YouTubeLinkInput youtubeLink={videoLink} setYoutubeLink={setVideoLink} />

              <label className="block text-gray-700 font-medium text-lg">Category</label>
              <Select
                value={category}
                onChange={handleCategoryChange}
                options={categories}
                placeholder="Select or type"
                isClearable
                getOptionLabel={(e) => e.label}
                getOptionValue={(e) => e.value}
                onInputChange={handleInputChange}
                onKeyDown={handleCategoryKeyDown}
                onBlur={handleCategoryBlur}
                className={submitClicked && !category ? "border-red-700 rounded-md" : ""}
              />
              {submitClicked && !category && <p className="text-red-700 text-sm mt-1">Category is required</p>}
            </div>
          )}

          <div className="flex justify-between mt-6">
            {step > 1 ? <button type="button" onClick={prevStep} className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400">Back</button> : <div />}
            {step < 3 ? <button type="button" onClick={nextStep} className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800">Next</button> : <button type="submit" disabled={loading} className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800">{loading ? "Adding..." : "Submit"}</button>}
          </div>
        </form>
      </div>
{showLoginModal && (
  <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
    <div className="bg-white rounded-2xl w-full max-w-xs shadow-xl overflow-hidden">
      <div className="p-6 text-center">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Login Required</h2>
        <p className="text-gray-600 text-sm mb-6">
          You need to be logged in to add a property. Do you want to log in now?
        </p>
      </div>

      <div className="flex border-t border-gray-200 divide-x divide-gray-200">
        <button
          onClick={() => setShowLoginModal(false)}
          className="flex-1 py-3 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={() => router.push("/login")}
          className="flex-1 py-3 text-blue-600 font-medium hover:bg-gray-50 transition-colors"
        >
          Login
        </button>
      </div>
    </div>
  </div>
)}


    </div>
  );
};

export default AddProperty;
