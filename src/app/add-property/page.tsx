"use client"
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
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [propertyType, setPropertyType] = useState("Land");
  const [transactionType, setTransactionType] = useState("For Sale");

  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [searchLocation, setSearchLocation] = useState("");
  const [price, setPrice] = useState("");
  const [propertyArea, setPropertyArea] = useState("");
  const [videoLink, setVideoLink] = useState("");
  const [category, setCategory] = useState<any | null>(null);
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [areaUnit, setAreaUnit] = useState("Sq. Meter");

  const [categories, setCategories] = useState<{ label: string; value: string }[]>([]);
  const [categoryInput, setCategoryInput] = useState("");

  // Ensure guestSessionToken exists
  useEffect(() => {
    if (!localStorage.getItem("guestSessionToken")) {
      localStorage.setItem("guestSessionToken", crypto.randomUUID());
    }
  }, []);

  const convertToSqMeters = (value: number, unit: string): number => {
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
          const formatted = data
            .filter((cat) => cat.category !== null)
            .map((cat) => ({ label: cat.category, value: cat.category }));
          setCategories(formatted);
        }
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    let token = localStorage.getItem("guestSessionToken");
    if (!token) {
      token = crypto.randomUUID();
      localStorage.setItem("guestSessionToken", token);
    }
    console.log("Guest Session Token:", token);
  }, []);
  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !price.trim() || !category) {
      toast.error("Title, location, price, and category are required");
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
    formData.append("category", category.value);
    formData.append("address", searchLocation);
    formData.append("latitude", latitude?.toString() || "");
    formData.append("longitude", longitude?.toString() || "");
    formData.append("propertyArea", areaInSqM.toString());
  
    if (images.length > 0) {
      images.forEach((image) => formData.append("images", image));
    }
  
    const guestSessionToken = localStorage.getItem("guestSessionToken");
    if (guestSessionToken) {
      formData.append("session_token", guestSessionToken);
      
      formData.append("status", "pending");
    }
  
    const token = localStorage.getItem("token");
  
    try {
      const res = await fetch("/api/add-properties/add-property", {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });
  
      setLoading(false);
  
      if (res.ok) {
        toast.success("Property added successfully");
  
        // ✅ Assign guest properties after login
        if (token && guestSessionToken) {
          const assignRes = await fetch("/api/assign-guest-properties", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ sessionToken: guestSessionToken }), // 🔑 fixed key
          });
  
          if (assignRes.ok) {
            console.log("Guest properties assigned successfully");
            localStorage.removeItem("guestSessionToken");
          } else {
            console.error("Failed to assign guest properties");
          }
        }
  
        router.push("/dashboard/manage-properties");
      } else {
        toast.error("Failed to add property, please try again");
      }
    } catch (err) {
      setLoading(false);
      console.error("Error adding property:", err);
      toast.error("Failed to add property, please try again");
    }
  };
  

  const handleCategoryChange = (selectedOption: any) => setCategory(selectedOption);

  const handleCreateNewCategory = (inputValue: string) => {
    if (!inputValue.trim()) return;
    const exists = categories.some(
      (cat) => cat.value.toLowerCase() === inputValue.toLowerCase()
    );
    if (!exists) {
      const newCategory = { label: inputValue, value: inputValue };
      setCategories([...categories, newCategory]);
      setCategory(newCategory);
    }
  };

  const handleCategoryKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && categoryInput.trim()) {
      e.preventDefault();
      handleCreateNewCategory(categoryInput.trim());
      setCategoryInput("");
    }
  };

  const handleInputChange = (newValue: string) => setCategoryInput(newValue);
  const handleCategoryBlur = () => {
    if (categoryInput.trim()) {
      handleCreateNewCategory(categoryInput.trim());
      setCategoryInput("");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 bg-gray-100">
      <ToastContainer />
      <h1 className="text-3xl font-bold mb-8">Add Property</h1>
      <form
        onSubmit={handleSubmit}
        className="space-y-6 grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div className="lg:col-span-2 flex flex-col space-y-3">
          <FormInput
            id="title"
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter property title"
            required
          />
          <label className="block text-lg font-medium text-gray-700">
            Description
          </label>
          <div className="bg-white rounded-lg shadow-md">
            <QuillEditor onChange={setDescription} />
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

        <div className="flex flex-col space-y-3">
          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">
              Property Type
            </label>
            <select
              className="p-2 rounded border w-full"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
            >
              <option value="Land">Land</option>
              <option value="House">House</option>
            </select>
          </div>

          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">
              Transaction Type
            </label>
            <select
              className="p-2 rounded border w-full"
              value={transactionType}
              onChange={(e) => setTransactionType(e.target.value)}
            >
              <option value="For Sale">For Sale</option>
              <option value="For Lease">For Lease</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col">
              <label
                htmlFor="propertyArea"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Area *
              </label>
              <input
                id="propertyArea"
                type="number"
                value={propertyArea}
                onChange={(e) => setPropertyArea(e.target.value)}
                placeholder="Enter area"
                required
                className="p-2 rounded border w-full h-10"
              />
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="areaUnit"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Unit
              </label>
              <select
                id="areaUnit"
                value={areaUnit}
                onChange={(e) => setAreaUnit(e.target.value)}
                className="p-2 rounded border w-full h-10"
              >
                <option value="Ropani">Ropani</option>
                <option value="Anna">Anna</option>
                <option value="Bigha">Bigha</option>
                <option value="Kattha">Kattha</option>
                <option value="Sq. Ft.">Sq. Ft.</option>
                <option value="Sq. Meter">Sq. Meter</option>
              </select>
            </div>
          </div>

          <FormInput
            id="price"
            label="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Enter price"
            required
            type="number"
          />
          <YouTubeLinkInput youtubeLink={videoLink} setYoutubeLink={setVideoLink} />
          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">
              Category
            </label>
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
          <div>
            <ImageUploader
              images={images}
              setImages={setImages}
              imagePreviews={imagePreviews}
              setImagePreviews={setImagePreviews}
            />
          </div>

          <button
            type="submit"
            className={`mt-4 px-4 py-2 bg-blue-500 text-white font-bold rounded-lg shadow-md ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={loading}
          >
            {loading ? "Adding..." : "Add Property"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProperty;
