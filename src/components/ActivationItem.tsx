import { useState } from "react";
import Link from "next/link";
import { FiEdit, FiTrash } from "react-icons/fi";
import Image from 'next/image';

interface Listing {
  id: number;
  slug: string;
  title: string;
  description: string;
  image_urls: string[];
  created_at: string;
}

interface ListingItemProps {
  listing: Listing;
  onDelete: (listingId: number) => Promise<void>;
}

const ActivationItem = ({ listing, onDelete }: ListingItemProps) => {
  const [isDeleteDialogVisible, setDeleteDialogVisible] = useState(false);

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
        <Link href={`/activation/${listing.slug}`} passHref>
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
      </div>

      <div className="flex items-center justify-between space-x-2 mt-4">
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

export default ActivationItem;
