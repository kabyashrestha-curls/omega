"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import FormInput from "../../components/DXNation/FormInput";
import ImageUploader from "../../components/DXNation/ImageUploader";
import LocationSection from '../../components/List/AddList/LocationSection';
import Select from "react-select";
import YouTubeLinkInput from '../../components/List/AddList/YouTubeLink';

const QuillEditor = dynamic(() => import("../../components/QuillEditor"), { ssr: false });

const AddProperty: React.FC = () => {
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [propertyType, setPropertyType] = useState("Land");
  const [transactionType, setTransactionType] = useState("For Sale");
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [searchLocation, setSearchLocation] = useState('');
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
  const router = useRouter();

  const convertToSqMeters = (value: number, unit: string) => {
    const conversions: { [key: string]: number } = {
      "Ropani": 508.72, "Anna": 31.80, "Bigha": 6772.63, "Kattha": 338.63, "Sq. Ft.": 0.092903, "Sq. Meter": 1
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
          setCategories(data.filter(cat => cat.category).map(cat => ({ label: cat.category, value: cat.category })));
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  // Category handlers
  const handleCategoryChange = (selectedOption: any) => setCategory(selectedOption);
  const handleCreateNewCategory = (inputValue: string) => {
    if (!inputValue.trim()) return;
    if (!categories.some(cat => cat.value.toLowerCase() === inputValue.toLowerCase())) {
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
      toast.error("Title, location, price, category, and images are required", { autoClose: 3000 });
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
    formData.append("latitude", latitude.toString());
    formData.append("longitude", longitude.toString());
    formData.append("propertyArea", areaInSqM.toString());
    images.forEach(img => formData.append("images", img));

    const token = localStorage.getItem("token");
    try {
      const res = await fetch("/api/add-property", { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: formData });
      setLoading(false);
      if (res.ok) {
        toast.success("Property added successfully", { autoClose: 3000 });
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
    <div>
      <ToastContainer />
      <h1>Add Property</h1>
      <form onSubmit={handleSubmit}>
        {/* Step 1: Title */}
        {step === 1 && (
          <div>
            <FormInput id="title" label="Title" value={title} onChange={e => setTitle(e.target.value)} placeholder="Enter title" required />
            <button type="button" onClick={nextStep} disabled={!title}>Next</button>
          </div>
        )}

        {/* Step 2: Address / Location */}
        {step === 2 && (
          <div>
            <LocationSection latitude={latitude} longitude={longitude} setLatitude={setLatitude} setLongitude={setLongitude} handleLocationSelect={(lat, lon) => { setLatitude(lat); setLongitude(lon); }} handleSearchLocationChange={setSearchLocation} />
            <button type="button" onClick={prevStep}>Back</button>
            <button type="button" onClick={nextStep} disabled={!latitude || !longitude || !searchLocation}>Next</button>
          </div>
        )}

        {/* Step 3: Price */}
        {step === 3 && (
          <div>
            <FormInput id="price" label="Price" value={price} onChange={e => setPrice(e.target.value)} placeholder="Enter price" required type="number" />
            <button type="button" onClick={prevStep}>Back</button>
            <button type="button" onClick={nextStep} disabled={!price}>Next</button>
          </div>
        )}

        {/* Step 4: Images */}
        {step === 4 && (
          <div>
            <div className="flex flex-wrap gap-4">
              {images.map((image, index) => (
                <div key={index} className="relative">
                  <img
                    src={imagePreviews[image.name] || URL.createObjectURL(image)}
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded border"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const newImages = images.filter((_, i) => i !== index);
                      setImages(newImages);
                      const newPreviews = { ...imagePreviews };
                      delete newPreviews[image.name];
                      setImagePreviews(newPreviews);
                    }}
                    className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>

            <ImageUploader
              images={images}
              setImages={setImages}
              imagePreviews={imagePreviews}
              setImagePreviews={setImagePreviews}
            />

            <div className="flex justify-between mt-4">
              <button type="button" onClick={prevStep} className="px-4 py-2 bg-gray-400 text-white rounded">Back</button>
              <button type="button" onClick={nextStep} disabled={images.length === 0} className="px-4 py-2 bg-blue-500 text-white rounded">Next</button>
            </div>
          </div>
        )}


        {/* Step 5: Property Type */}
        {step === 5 && (
          <div>
            <label>Property Type</label>
            <select value={propertyType} onChange={e => setPropertyType(e.target.value)}>
              <option value="Land">Land</option>
              <option value="House">House</option>
            </select>
            <button type="button" onClick={prevStep}>Back</button>
            <button type="button" onClick={nextStep}>Next</button>
          </div>
        )}

        {/* Step 6: Transaction Type */}
        {step === 6 && (
          <div>
            <label>Transaction Type</label>
            <select value={transactionType} onChange={e => setTransactionType(e.target.value)}>
              <option value="For Sale">For Sale</option>
              <option value="For Lease">For Lease</option>
            </select>
            <button type="button" onClick={prevStep}>Back</button>
            <button type="button" onClick={nextStep}>Next</button>
          </div>
        )}

        {/* Step 7: Area + Unit */}
        {step === 7 && (
          <div>
            <input type="number" value={propertyArea} onChange={e => setPropertyArea(e.target.value)} placeholder="Enter area" />
            <select value={areaUnit} onChange={e => setAreaUnit(e.target.value)}>
              <option value="Ropani">Ropani</option>
              <option value="Anna">Anna</option>
              <option value="Bigha">Bigha</option>
              <option value="Kattha">Kattha</option>
              <option value="Sq. Ft.">Sq. Ft.</option>
              <option value="Sq. Meter">Sq. Meter</option>
            </select>
            <button type="button" onClick={prevStep}>Back</button>
            <button type="button" onClick={nextStep}>Next</button>
          </div>
        )}

        {/* Step 8: YouTube Link */}
        {step === 8 && (
          <div>
            <YouTubeLinkInput youtubeLink={videoLink} setYoutubeLink={setVideoLink} />
            <button type="button" onClick={prevStep}>Back</button>
            <button type="button" onClick={nextStep}>Next</button>
          </div>
        )}

        {/* Step 9: Category */}
        {step === 9 && (
          <div>
            <Select value={category} onChange={handleCategoryChange} options={categories} placeholder="Select or type" isClearable getOptionLabel={e => e.label} getOptionValue={e => e.value} onInputChange={handleInputChange} onKeyDown={handleCategoryKeyDown} onBlur={handleCategoryBlur} />
            <button type="button" onClick={prevStep}>Back</button>
            <button type="button" onClick={nextStep}>Next</button>
          </div>
        )}

        {/* Step 10: Description */}
        {step === 10 && (
          <div>
            <QuillEditor onChange={setDescription} />
            <button type="button" onClick={prevStep}>Back</button>
            <button type="submit" disabled={loading}>{loading ? "Adding..." : "Submit"}</button>
          </div>
        )}
      </form>
    </div>
  );
};

export default AddProperty;
