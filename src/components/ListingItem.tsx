import { useState, useEffect } from "react";
import Link from "next/link";
import { FiEdit, FiStar, FiTrash } from "react-icons/fi";
import Image from 'next/image';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface Listing {
  id: number;
  slug: string;
  title: string;
  description: string;
  image_urls: string[];
  created_at: string;
  featured: boolean;
  feature_end_date?: string; // Add end date to the listing type if available
}

interface ListingItemProps {
  listing: Listing;
  onToggleFeature: (listingId: number, isFeatured: boolean, startDate: string, endDate: string) => Promise<void>;
  onDelete: (listingId: number) => Promise<void>;
  userCredits: number;
}

const ListingItem = ({ listing, onToggleFeature, onDelete, userCredits }: ListingItemProps) => {
  const [isFormVisible, setFormVisible] = useState(false);
  const [startDate, setStartDate] = useState<Date | null>(new Date()); // Default to today
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [totalCost, setTotalCost] = useState<number>(0);
  const [isDialogVisible, setDialogVisible] = useState(false);
  const [isDeleteDialogVisible, setDeleteDialogVisible] = useState(false); // Add state for delete confirmation dialog
  const [isFeatured, setIsFeatured] = useState(listing.featured);
  const [daysUntilEnd, setDaysUntilEnd] = useState<number | null>(null); // Track days until feature ends

  useEffect(() => {
    setIsFeatured(listing.featured);
    calculateTotalCost();
    
    // Calculate days until feature ends if the listing is featured
    if (listing.featured && listing.feature_end_date) {
      const end = new Date(listing.feature_end_date);
      const daysLeft = Math.ceil((end.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
      setDaysUntilEnd(daysLeft > 0 ? daysLeft : 0); // Set to 0 if the date has passed
    } else {
      setDaysUntilEnd(null); // Reset if not featured
    }
  }, [startDate, endDate, listing.featured, listing.feature_end_date]);

  const calculateTotalCost = () => {
    if (!startDate || !endDate) return;
    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    setTotalCost(days + 1); // Adding 1 to include the start day in the total
  };

  const handleToggleFeature = async () => {
    if (isFeatured) {
      setDialogVisible(true);
    } else {
      if (userCredits < totalCost) {
        alert("You don't have enough credits to feature this listing.");
        return;
      }
      setFormVisible(true);
    }
  };

  const handleSubmitFeature = async () => {
    if (!startDate || !endDate) {
      alert("Please select both start and end dates.");
      return;
    }
    setIsSubmitting(true);
  
    try {
      await onToggleFeature(listing.id, true, startDate.toISOString(), endDate.toISOString());
  
      setIsFeatured(true);
      setFormVisible(false);
  
      // Use endDate directly
      const end = new Date(endDate);
      const daysLeft = Math.ceil((end.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
      setDaysUntilEnd(daysLeft > 0 ? daysLeft : 0);
    } catch (error) {
      console.error("Error featuring listing:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUnfeature = async () => {
    setDialogVisible(false);
    await onToggleFeature(listing.id, false, "", "");
    setIsFeatured(false);
    setDaysUntilEnd(null); // Reset days until end
  };

  const handleCancelUnfeature = () => setDialogVisible(false);

  // Delete handling
  const handleDelete = () => {
    setDeleteDialogVisible(true); // Show confirmation dialog
  };

  const handleConfirmDelete = async () => {
    try {
      await onDelete(listing.id);
      setDeleteDialogVisible(false); // Close confirmation dialog after deletion
    } catch (error) {
      console.error("Error deleting listing:", error);
    }
  };

  const handleCancelDelete = () => setDeleteDialogVisible(false); // Close confirmation dialog without deleting

  return (
    <div key={listing.id} className="bg-slate-700 rounded-lg p-4 shadow-md flex flex-col justify-between">
      <div>
        <Link href={`/lists/${listing.slug}`} passHref>
          <h2 className="text-lg font-bold text-white mb-2 cursor-pointer">{listing.title}</h2>
        </Link>
        {listing.image_urls.length > 0 && (
          <div className="w-full h-32 relative mb-2">
            <Image
              src={listing.image_urls[0]}
              alt={listing.title}
              layout="fill"
              objectFit="cover"
              className="rounded-lg"
            />
          </div>
        )}
        <p className="text-sm text-gray-400">
          {new Date(listing.created_at).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
          })}
        </p>
        
        {/* Show days remaining if featured */}
        {isFeatured && daysUntilEnd !== null && (
          <p className="text-sm text-yellow-400 mt-2">
            Featured ends in {daysUntilEnd} {daysUntilEnd === 1 ? "day" : "days"}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between space-x-2 mt-4">
        <button
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded"
          onClick={handleToggleFeature}
        >
          <FiStar className={`inline-block ${isFeatured ? 'text-yellow-400' : ''}`} />
        </button>

        <Link href={`/dashboard/edit-activation/${listing.id}`}>
          <p className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded">
            <FiEdit className="inline-block" />
          </p>
        </Link>
        <button
          className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
          onClick={handleDelete} // Trigger delete confirmation dialog
        >
          <FiTrash className="inline-block" />
        </button>
      </div>

      {/* Feature form, only shown when not featured */}
      {!isFeatured && isFormVisible && (
        <div className="mt-4">
          <div className="mb-2">
            <label className="block text-sm text-white">Start Date:</label>
            <DatePicker
              selected={startDate}
              onChange={(date: Date | null) => setStartDate(date)}
              minDate={new Date()}
              className="p-2 rounded bg-gray-700 text-white"
              dateFormat="yyyy-MM-dd"
            />
          </div>
          <div className="mb-2">
            <label className="block text-sm text-white">End Date:</label>
            <DatePicker
              selected={endDate}
              onChange={(date: Date | null) => setEndDate(date)}
              minDate={startDate || new Date()}
              className="p-2 rounded bg-gray-700 text-white"
              dateFormat="yyyy-MM-dd"
            />
          </div>
          <p className="text-sm text-yellow-400">Total Credits Required: {totalCost}</p>
          <button
            onClick={handleSubmitFeature}
            disabled={isSubmitting}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded mt-2"
          >
            {isSubmitting ? "Submitting..." : "Feature Listing"}
          </button>
        </div>
      )}

      {/* Confirmation Dialog for Un-featuring */}
      {isDialogVisible && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
            <h2 className="text-xl font-bold mb-4">Are you sure?</h2>
            <p className="mb-4">Do you want to unfeature this listing?</p>
            <div className="flex justify-between">
              <button
                className="bg-gray-400 text-white px-4 py-2 rounded"
                onClick={handleCancelUnfeature}
              >
                Cancel
              </button>
              <button
                className="bg-red-500 text-white px-4 py-2 rounded"
                onClick={handleUnfeature}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog for Deleting */}
      {isDeleteDialogVisible && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
            <h2 className="text-xl font-bold mb-4">Are you sure?</h2>
            <p className="mb-4">Do you want to delete this listing?</p>
            <div className="flex justify-between">
              <button
                className="bg-gray-400 text-white px-4 py-2 rounded"
                onClick={handleCancelDelete}
              >
                Cancel
              </button>
              <button
                className="bg-red-500 text-white px-4 py-2 rounded"
                onClick={handleConfirmDelete}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListingItem;
