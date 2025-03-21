"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import FormInput from "../../../components/DXNation/FormInput";
import ImageUploader from "../../../components/DXNation/ImageUploader";

const QuillEditor = dynamic(() => import("../../../components/QuillEditor"), {
  ssr: false,
});

const AddPost: React.FC = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState<string[]>([
    "Travel",
    "Tech",
    "Lifestyle",
    "Education",
    "Food",
  ]); // Example categories
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<{ [key: string]: string }>(
    {}
  );
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAddCategory = (newCategory: string) => {
    if (!categories.includes(newCategory)) {
      setCategories([...categories, newCategory]);
    }
    setCategory(newCategory);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !category.trim()) {
      toast.error("Title and category are required", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    const formData = new FormData();
    setLoading(true);

    // Append basic fields
    formData.append("title", title);
    formData.append("content", content);
    formData.append("category", category);

    // Append images
    if (images.length === 0) {
      formData.append("images", "/uploads/default-post-image.jpg");
    } else {
      images.forEach((image, index) => {
        formData.append("images", image);
      });
    }

    const token = localStorage.getItem("token");
    try {
      const res = await fetch("/api/add-post", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      setLoading(false);
      if (res.ok) {
        toast.success("Post added successfully", {
          position: "top-right",
          autoClose: 3000,
        });
        router.push("/dashboard/manage-posts");
      } else {
        toast.error("Failed to add post, please try again", {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } catch (error) {
      setLoading(false);
      console.error("Error adding post:", error);
      toast.error("Failed to add post, please try again", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 bg-gray-100 rounded-lg shadow-lg">
      <ToastContainer />
      <h1 className="text-3xl font-bold mb-8 text-center">Add New Post</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div >
          {/* Title */}
          <FormInput
            id="title"
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title"
            required
          />
        </div>

        {/* Content */}
        <div>
          <label className="block text-lg font-medium mb-2 text-gray-700">
            Content
          </label>
          <div className="bg-white rounded-lg shadow-md">
            <QuillEditor onChange={setContent} />
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-lg font-medium mb-2 text-gray-700">
            Category
          </label>
          <div className="relative">
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              list="category-options"
              placeholder="Select or type a category"
              className="p-2 rounded border w-full"
            />
            <datalist id="category-options">
              {categories.map((cat, index) => (
                <option key={index} value={cat} />
              ))}
            </datalist>
          </div>
        </div>

        {/* Image Gallery */}
        <div>
          <label className="block text-lg font-medium mb-2 text-gray-700">
            Image Gallery
          </label>
          <ImageUploader
            images={images}
            setImages={setImages}
            imagePreviews={imagePreviews}
            setImagePreviews={setImagePreviews}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className={`mt-4 px-4 py-2 bg-blue-500 text-white font-bold rounded-lg shadow-md ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          {loading ? "Adding..." : "Add Post"}
        </button>
      </form>
    </div>
  );
};

export default AddPost;
