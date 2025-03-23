"use client"
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import FormInput from "../../../components/DXNation/FormInput";
import ImageUploader from "../../../components/DXNation/ImageUploader";
import Select from "react-select";
import { useDebouncedCallback } from "use-debounce";

const QuillEditor = dynamic(() => import("../../../components/QuillEditor"), {
  ssr: false,
});

const AddProperty: React.FC = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [propertyType, setPropertyType] = useState("Land");
  const [transactionType, setTransactionType] = useState("For Sale");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [videoLink, setVideoLink] = useState("");
  const [category, setCategory] = useState<any | null>(null); // New state for category (with selected category object)
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const [categories, setCategories] = useState<{ label: string; value: string }[]>([]);

  // Fetch categories on load
  useEffect(() => {
    const fetchCategories = async () => {
      const res = await fetch("/api/get-categories");
      const data = await res.json();
      if (data.success) {
        setCategories(data.categories.map((cat: string) => ({ label: cat, value: cat })));
      }
    };
    fetchCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !location.trim() || !price.trim() || !category) {
      toast.error("Title, location, price, and category are required", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    const formData = new FormData();
    setLoading(true);

    formData.append("title", title);
    formData.append("description", description);
    formData.append("propertyType", propertyType);
    formData.append("transactionType", transactionType);
    formData.append("location", location);
    formData.append("price", price);
    formData.append("videoLink", videoLink);
    formData.append("category", category.value); // Use category value (not label)

    if (images.length === 0) {
      formData.append("images", "/uploads/default-property-image.jpg");
    } else {
      images.forEach((image) => {
        formData.append("images", image);
      });
    }

    const token = localStorage.getItem("token");
    try {
      const res = await fetch("/api/add-property", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      setLoading(false);
      if (res.ok) {
        toast.success("Property added successfully", {
          position: "top-right",
          autoClose: 3000,
        });
        router.push("/dashboard/manage-properties");
      } else {
        toast.error("Failed to add property, please try again", {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } catch (error) {
      setLoading(false);
      console.error("Error adding property:", error);
      toast.error("Failed to add property, please try again", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const handleCategoryChange = (selectedOption: any) => {
    setCategory(selectedOption);
  };

  const handleCreateNewCategory = async (inputValue: string) => {
    if (inputValue && !categories.find((cat) => cat.value.toLowerCase() === inputValue.toLowerCase())) {
      // Add a new category to the backend (make API call)
      const newCategory = { label: inputValue, value: inputValue };
      setCategories([...categories, newCategory]);

      // Add the category to form data
      setCategory(newCategory);
    }
  };

  const debouncedCreateCategory = useDebouncedCallback(handleCreateNewCategory, 500);

  return (
    <div className="container mx-auto px-4 py-8 bg-gray-100 rounded-lg shadow-lg">
      <ToastContainer />
      <h1 className="text-3xl font-bold mb-8 text-center">Add New Property</h1>
      <form onSubmit={handleSubmit} className="space-y-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col space-y-4">
          <FormInput id="title" label="Property Title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter property title" required />
          
          <label className="block text-lg font-medium mb-2 text-gray-700">Description</label>
          <div className="bg-white rounded-lg shadow-md">
            <QuillEditor onChange={setDescription} />
          </div>

          <FormInput id="location" label="Location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Enter property location" required />
          
          <FormInput id="price" label="Price" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Enter price" required type="number" />
          
          <FormInput id="videoLink" label="YouTube Video Link" value={videoLink} onChange={(e) => setVideoLink(e.target.value)} placeholder="Enter YouTube video URL" />
          
          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">Category</label>
            <Select
              value={category}
              onChange={handleCategoryChange}
              options={categories}
              placeholder="Select or type to add a category"
              onInputChange={debouncedCreateCategory}
              isClearable
              getOptionLabel={(e) => e.label}
              getOptionValue={(e) => e.value}
              inputValue={category?.label || ""}
            />
          </div>
        </div>

        <div className="flex flex-col space-y-4">
          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">Property Type</label>
            <select className="p-2 rounded border w-full" value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
              <option value="Land">Land</option>
              <option value="House">House</option>
            </select>
          </div>

          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">Transaction Type</label>
            <select className="p-2 rounded border w-full" value={transactionType} onChange={(e) => setTransactionType(e.target.value)}>
              <option value="For Sale">For Sale</option>
              <option value="For Lease">For Lease</option>
            </select>
          </div>

          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">Image Gallery</label>
            <ImageUploader images={images} setImages={setImages} imagePreviews={imagePreviews} setImagePreviews={setImagePreviews} />
          </div>

          <button type="submit" className={`mt-4 px-4 py-2 bg-blue-500 text-white font-bold rounded-lg shadow-md ${loading ? "opacity-50 cursor-not-allowed" : ""}`} disabled={loading}>
            {loading ? "Adding..." : "Add Property"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProperty;
