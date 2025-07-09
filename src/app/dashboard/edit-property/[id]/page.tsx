"use client";
import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";
import heic2any from "heic2any";
import QuillEditor from "@/components/QuillEditor";  // Import QuillEditor
import EditListingForm from '@/components/dashboard/edit-listing/EditListingForm';
import EditPostForm from "@/components/dashboard/edit-post/EditPostForm";
import ImageUploader from "@/components/dashboard/edit-post/ImageUploader";
import PostCategorySelection from "@/components/PostCategorySelection";
import FormInput from "@/components/List/AddList/FormInput";


interface Category {
  id: string;
  name: string;
}

const EditListing: React.FC = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");  // Added price state
  const [propertyType, setPropertyType] = useState("");  // Added property type state
  const [address, setLocation] = useState("");  // Added location state
  const [transactionType, setTransactionType] = useState("");  // Added transaction type state
  const [youtubeLink, setYoutubeLink] = useState("");  // Added youtube link state
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [currentImageUrls, setCurrentImageUrls] = useState<string[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  //const [address, setAddress] = useState('');
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [area, setArea] = useState(""); // Add this line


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
      const res = await fetch(`/api/get-my-property/${listingId}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const data = await res.json();
        setTitle(data.title);
        setDescription(data.description);
        setPrice(data.price);  // Set price
        setPropertyType(data.property_type);  // Set property type
        setLocation(data.location);  // Set location
        setTransactionType(data.transaction_type);  // Set transaction type
        setYoutubeLink(data.video_link);  // Set youtube link
        setCurrentImageUrls(data.images);
        setSelectedCategory(data.category);
        setArea(data.area); // Add this inside fetchListing function
        setLatitude(data.latitude);
        setLongitude(data.longitude);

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
      const res = await fetch("/api/get-categories-properties", {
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
    formData.append("price", price);  // Append price
    formData.append("property_type", propertyType);  // Append property type
    formData.append("location", address);  // Append location
    formData.append("transaction_type", transactionType);  // Append transaction type
    formData.append("youtube_link", youtubeLink);  // Append youtube link
    formData.append("image_urls", JSON.stringify(currentImageUrls));
    formData.append("category", selectedCategory);
    formData.append("area", area);
     // Append latitude and longitude
  formData.append("latitude", latitude?.toString() || "");
  formData.append("longitude", longitude?.toString() || "");



    const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`/api/update-property/${id}`, {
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
      <div className="container mx-auto px-4 py-8 bg-gray-100">
        <h1 className="text-3xl font-bold mb-8">Edit Property</h1>
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 flex flex-col space-y-3">
              <EditListingForm
                title={title}
                description={description}
                address={address}
                latitude={latitude}
                longitude={longitude}
                setTitle={setTitle}
                setDescription={setDescription}
                setAddress={setLocation}
                setLatitude={setLatitude}
                setLongitude={setLongitude}
              />
            </div>

            <div className="flex flex-col space-y-3">
              <div>
                <label className="text-lg text-gray-600 font-medium" htmlFor="propertyType">
                  Property Type
                </label>
                <select
                  id="propertyType"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full px-4 py-2 border rounded"
                >
                  <option value="House">House</option>
                  <option value="Land">Land</option>
                </select>
              </div>

              <div>
                <label className="text-lg text-gray-600 font-medium" htmlFor="transactionType">
                  Transaction Type
                </label>
                <select
                  id="transactionType"
                  value={transactionType}
                  onChange={(e) => setTransactionType(e.target.value)}
                  className="w-full px-4 py-2 border rounded"
                >
                  <option value="For Sale">For Sale</option>
                  <option value="For Lease">For Lease</option>
                </select>
              </div>

              <div>
                <label className="text-lg text-gray-600 font-medium" htmlFor="area">
                  Area <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full px-4 py-2 border rounded"
                  required
                />
              </div>

              <div>
                <label className="text-lg text-gray-600 font-medium" htmlFor="price">
                  Price <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-4 py-2 border rounded"
                  required
                />
              </div>

              <div>
                <label className="text-lg text-gray-600 font-medium" htmlFor="youtubeLink">
                  YouTube Link
                </label>
                <input
                  type="url"
                  id="youtubeLink"
                  value={youtubeLink}
                  onChange={(e) => setYoutubeLink(e.target.value)}
                  className="w-full px-4 py-2 border rounded"
                />
              </div>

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
                className={`mt-4 px-4 py-2 bg-blue-500 text-white font-bold rounded-lg shadow-md ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Updating..." : "Update Property"}
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
};

export default EditListing;
