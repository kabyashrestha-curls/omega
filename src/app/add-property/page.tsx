"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import FormInput from "../../components/DXNation/FormInput";
import ImageUploader from "../../components/DXNation/ImageUploader";
import LocationSection from "../../components/List/AddList/LocationSection";
import Select from "react-select";
import YouTubeLinkInput from "../../components/List/AddList/YouTubeLink";

const QuillEditor = dynamic(() => import("../../components/QuillEditor"), {
  ssr: false,
});

const AddProperty: React.FC = () => {
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [propertyType, setPropertyType] = useState("Land");
  const [transactionType, setTransactionType] = useState("For Sale");
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [searchLocation, setSearchLocation] = useState("");
  const [price, setPrice] = useState("");
  const [propertyArea, setPropertyArea] = useState("");
  const [areaUnit, setAreaUnit] = useState("Sq. Meter");
  const [videoLink, setVideoLink] = useState("");
  const [category, setCategory] = useState<any | null>(null);
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<{ [key: string]: string }>(
    {}
  );
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<
    { label: string; value: string }[]
  >([]);
  const [categoryInput, setCategoryInput] = useState("");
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

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/get-categories-properties");
        const data = await res.json();
        if (res.ok && Array.isArray(data)) {
          setCategories(
            data
              .filter((cat) => cat.category)
              .map((cat) => ({ label: cat.category, value: cat.category }))
          );
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  // Category Handlers
  const handleCategoryChange = (selectedOption: any) =>
    setCategory(selectedOption);
  const handleCreateNewCategory = (inputValue: string) => {
    if (!inputValue.trim()) return;
    if (
      !categories.some(
        (cat) => cat.value.toLowerCase() === inputValue.toLowerCase()
      )
    ) {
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
  const handleCategoryBlur = () => {
    if (categoryInput.trim() !== "") {
      handleCreateNewCategory(categoryInput.trim());
      setCategoryInput("");
    }
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !latitude || !longitude || images.length === 0) {
      toast.error("Title, location, price, category, and images are required", {
        autoClose: 3000,
      });
      return;
    }

    const areaInSqM = convertToSqMeters(Number(propertyArea), areaUnit);
    const formData = new FormData();
    setLoading(true);

    formData.append("title", title);
    formData.append("description", description);
    formData.append("propertyType", propertyType);
    formData.append("transactionType", transactionType);
    formData.append("price", price);
    formData.append("videoLink", videoLink);
    formData.append("category", category?.value || "");
    formData.append("address", searchLocation);
    formData.append("latitude", latitude.toString());
    formData.append("longitude", longitude.toString());
    formData.append("propertyArea", areaInSqM.toString());
    images.forEach((img) => formData.append("images", img));

    const token = localStorage.getItem("token");
    try {
      const res = await fetch("/api/add-property", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      setLoading(false);
      if (res.ok) {
        toast.success("Property added successfully", { autoClose: 3000 });
        router.push("/dashboard/manage-properties");
      } else {
        toast.error("Failed to add property, please try again", {
          autoClose: 3000,
        });
      }
    } catch (error) {
      setLoading(false);
      console.error(error);
      toast.error("Failed to add property, please try again", {
        autoClose: 3000,
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-8">
        <ToastContainer />

        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Add Property
        </h1>

        {/* Step Navigation Tabs */}
        <div className="flex justify-between mb-6">
          {[1, 2, 3].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setStep(num)}
              className={`px-4 py-2 border-b-2 ${
                step === num
                  ? "border-blue-600 text-blue-600 font-semibold"
                  : "border-transparent text-gray-500"
              }`}
            >
              Step {num}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 1: Title, Image, Description */}
          {step === 1 && (
            <div className="space-y-4">
              <FormInput
                id="title"
                label="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter property title"
                required
              />

              <ImageUploader
                images={images}
                setImages={setImages}
                imagePreviews={imagePreviews}
                setImagePreviews={setImagePreviews}
              />

              <QuillEditor onChange={setDescription} />
            </div>
          )}

          {/* Step 2: Address + Location */}
          {step === 2 && (
            <div>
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
          )}

          {/* Step 3: Other details */}
          {step === 3 && (
            <div className="space-y-4">
              <FormInput
                id="price"
                label="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter price"
                type="number"
                required
              />

              <label className="block text-gray-700 font-medium">
                Property Type
              </label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="Land">Land</option>
                <option value="House">House</option>
              </select>

              <label className="block text-gray-700 font-medium">
                Transaction Type
              </label>
              <select
                value={transactionType}
                onChange={(e) => setTransactionType(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="For Sale">For Sale</option>
                <option value="For Lease">For Lease</option>
              </select>

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="number"
                  value={propertyArea}
                  onChange={(e) => setPropertyArea(e.target.value)}
                  placeholder="Enter area"
                  className="w-full border rounded-lg px-3 py-2"
                />
                <select
                  value={areaUnit}
                  onChange={(e) => setAreaUnit(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                >
                  <option value="Ropani">Ropani</option>
                  <option value="Anna">Anna</option>
                  <option value="Bigha">Bigha</option>
                  <option value="Kattha">Kattha</option>
                  <option value="Sq. Ft.">Sq. Ft.</option>
                  <option value="Sq. Meter">Sq. Meter</option>
                </select>
              </div>

              <YouTubeLinkInput
                youtubeLink={videoLink}
                setYoutubeLink={setVideoLink}
              />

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
              />
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-6">
            {step > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
              >
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                {loading ? "Adding..." : "Submit"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProperty;
