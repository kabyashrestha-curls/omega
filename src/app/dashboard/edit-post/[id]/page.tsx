"use client"
import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";
import heic2any from "heic2any";
import QuillEditor from "@/components/QuillEditor";  // Import QuillEditor

import EditPostForm from "@/components/dashboard/edit-post/EditPostForm";
import ImageUploader from "@/components/dashboard/edit-post/ImageUploader";
import PostCategorySelection from "@/components/PostCategorySelection";

interface Category {
  id: string;
  name: string;
}

const EditListing: React.FC = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [currentImageUrls, setCurrentImageUrls] = useState<string[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
    if (!id) {
      router.push("/login");
      return;
    }

    const token = localStorage.getItem("token");
    if (token) {
      fetchListing(id, token);
      fetchCategories(token);
    } else {
      router.push("/login");
    }
  }, [router, params]);

  const fetchListing = async (listingId: string, token: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/get-post/${listingId}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const data = await res.json();
        setTitle(data.title);
        setDescription(data.content);
        setCurrentImageUrls(data.images);
        setSelectedCategory(data.category);
      } else {
        toast.error("Failed to fetch listing data");
      }
    } catch (error) {
      toast.error("Error fetching listing data");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCategories = async (token: string) => {
    try {
      const res = await fetch("/api/post-categories/get", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const data = await res.json();
        const categoryList = data.map(
          (category: { category: string }, index: number) => ({
            id: String(index),
            name: category.category,
          })
        );

        setCategories(categoryList);
      } else {
        toast.error("Failed to fetch categories");
      }
    } catch (error) {
      toast.error("Error fetching categories");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    setIsSubmitting(true);

    formData.append("title", title);
    formData.append("description", description);
    formData.append("image_urls", JSON.stringify(currentImageUrls));
    formData.append("category", selectedCategory);

    const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`/api/update-post/${id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (res.ok) {
        toast.success("Post updated successfully");
      } else {
        toast.error("Failed to update post");
      }
    } catch (error) {
      toast.error("Error updating post");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
  
    for (const file of files) {
      try {
        let fileToUpload = file;
  
        // Convert HEIC to JPG before uploading
        if (file.type === "image/heic" || file.type === "image/heif") {
          const convertedBlob = await heic2any({
            blob: file,
            toType: "image/jpeg",
            quality: 0.8,
          });
  
          fileToUpload = new File([convertedBlob as Blob], file.name.replace(/\..+$/, ".jpg"), {
            type: "image/jpeg",
          });
        }
  
        // Upload to server
        const formData = new FormData();
        formData.append("file", fileToUpload);
  
        const token = localStorage.getItem("token");
        const res = await fetch("/api/upload-image", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        });
  
        if (res.ok) {
          const { imageUrl } = await res.json();
          setCurrentImageUrls((prevUrls) => [...prevUrls, imageUrl]);
  
          // Create preview
          const previewUrl = URL.createObjectURL(fileToUpload);
          setImagePreviews((prevPreviews) => [...prevPreviews, previewUrl]);
  
          toast.success("Image uploaded successfully");
        } else {
          toast.error("Failed to upload image");
        }
      } catch (error) {
        toast.error("Error uploading image");
      }
    }
  };

  const handleRearrangeImages = (newImages: { original: string }[]) => {
    setCurrentImageUrls(newImages.map((image) => image.original));
  };

  const removeImage = (index: number) => {
    if (index < currentImageUrls.length) {
      setCurrentImageUrls((prev) => prev.filter((_, i) => i !== index));
    } else {
      const adjustedIndex = index - currentImageUrls.length;
      setImages((prev) => prev.filter((_, i) => i !== adjustedIndex));
      setImagePreviews((prev) =>
        prev.filter((_, i) => i !== adjustedIndex)
      );
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="container mx-auto px-4 py-8 bg-slate-200">
        <h1 className="text-3xl font-bold mb-8">Edit Post</h1>
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <form onSubmit={handleSubmit} className="flex space-x-4">
            <div className="flex-1 space-y-6">
              <EditPostForm
                title={title}
                description={description}
                setTitle={setTitle}
                setDescription={setDescription}
              />
              {/* Use QuillEditor instead of ReactQuill */}
              <QuillEditor
                onChange={(content) => setDescription(content)}
                initialContent={description}
                required={true}
              />
            </div>
            <div className="w-1/3 space-y-6">
              <ImageUploader
                images={images}
                currentImageUrls={currentImageUrls}
                onImageChange={handleImageChange}
                onRemoveImage={removeImage}
                onRearrangeImages={handleRearrangeImages}
              />
              <PostCategorySelection
                categories={categories}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />

              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Updating..." : "Update Listing"}
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
};

export default EditListing;


