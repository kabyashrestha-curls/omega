"use client";
import { useState, useEffect } from "react";

interface QSLCard {
  id: number;
  callsign: string;
  image_url: string;
}

const ImageUploadForm = () => {
  const [file, setFile] = useState<File | null>(null);
  const [callsign, setCallsign] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [qslCards, setQslCards] = useState<QSLCard[]>([]);
  const [editing, setEditing] = useState<QSLCard | null>(null);

  // Fetch QSL cards on load
  useEffect(() => {
    fetchQslCards();
  }, []);

  const fetchQslCards = async () => {
    try {
      const response = await fetch("/api/qsl-gallery");
      if (!response.ok) throw new Error("Failed to fetch QSL cards.");
      const data = await response.json();
      setQslCards(data);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile)); // Set image preview
    }
  };

  const handleCallsignChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCallsign(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file || !callsign) {
      setError("Please provide a callsign and select an image.");
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("image", file);
    formData.append("callsign", callsign);

    try {
      const response = await fetch("/api/qsl-gallery", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Failed to upload image.");

      setSuccess(true);
      setFile(null);
      setCallsign("");
      setPreview(null);
      fetchQslCards(); // Refresh gallery
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (card: QSLCard) => {
    setEditing(card);
    setCallsign(card.callsign);
    setPreview(card.image_url);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!callsign) {
      setError("Please provide a callsign.");
      return;
    }

    setLoading(true);
    setError(null);

    const updatedCard = {
      callsign,
      image_url: preview || "",
    };

    try {
      const response = await fetch(`/api/qsl-gallery/${editing?.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedCard),
      });

      if (!response.ok) throw new Error("Failed to update QSL card.");

      setSuccess(true);
      setEditing(null);
      setCallsign("");
      setPreview(null);
      fetchQslCards(); // Refresh gallery
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this QSL card?")) return;

    try {
      const response = await fetch(`/api/qsl-gallery/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete QSL card.");

      // Refresh QSL cards after deletion
      fetchQslCards();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-800 text-white shadow-md rounded-md mt-7">
     

      {error && <p className="text-red-500 text-center">{error}</p>}
      {success && (
        <p className="text-green-500 text-center">Image uploaded successfully!</p>
      )}

      {/* Edit Form */}
      {editing ? (
        <form onSubmit={handleUpdate} className="mb-6">
          <h2 className="text-xl font-semibold mb-3">Edit QSL Card</h2>
          <div className="mb-4">
            <label htmlFor="callsign" className="block text-sm">Callsign</label>
            <input
              type="text"
              id="callsign"
              name="callsign"
              value={callsign}
              onChange={handleCallsignChange}
              required
              className="w-full p-2 mt-2 border rounded-md bg-gray-700 text-white"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="image" className="block text-sm">Select Image</label>
            <input
              type="file"
              id="image"
              name="image"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full p-2 mt-2 border rounded-md bg-gray-700 text-white"
            />
          </div>

          {/* Show Image Preview */}
          {preview && (
            <div className="mb-4">
              <p className="text-sm">Preview:</p>
              <img
                src={preview}
                alt="Preview"
                className="w-full h-48 object-contain mt-2 border rounded-md"
              />
            </div>
          )}

          <button
            type="submit"
            className={`w-full p-3 bg-blue-600 text-white rounded-md ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
            disabled={loading}
          >
            {loading ? "Updating..." : "Update"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleSubmit} className="mb-6">
          <div className="mb-4">
            <label htmlFor="callsign" className="block text-sm">Callsign</label>
            <input
              type="text"
              id="callsign"
              name="callsign"
              value={callsign}
              onChange={handleCallsignChange}
              required
              className="w-full p-2 mt-2 border rounded-md bg-gray-700 text-white"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="image" className="block text-sm">Select Image</label>
            <input
              type="file"
              id="image"
              name="image"
              accept="image/*"
              onChange={handleFileChange}
              required
              className="w-full p-2 mt-2 border rounded-md bg-gray-700 text-white"
            />
          </div>

          {/* Show Image Preview */}
          {preview && (
            <div className="mb-4">
              <p className="text-sm">Preview:</p>
              <img
                src={preview}
                alt="Preview"
                className="w-full h-48 object-contain mt-2 border rounded-md"
              />
            </div>
          )}

          <button
            type="submit"
            className={`w-full p-3 bg-blue-600 text-white rounded-md ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
            disabled={loading}
          >
            {loading ? "Uploading..." : "Upload"}
          </button>
        </form>
      )}

      {/* Display Uploaded QSL Cards */}
      <h2 className="text-xl font-semibold mb-3">QSL Cards Gallery</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {qslCards.length > 0 ? (
          qslCards.map((card) => (
            <div key={card.id} className="relative bg-gray-700 p-2 rounded-md">
              <img
                src={card.image_url}
                alt={card.callsign}
                className="w-full h-40 object-contain rounded-md"
              />
              <p className="text-center mt-2">{card.callsign}</p>
              <button
                onClick={() => handleEdit(card)}
                className="absolute top-2 left-2 bg-yellow-500 text-white px-2 py-1 rounded-md text-xs"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(card.id)}
                className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md text-xs"
              >
                Delete
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-400">No QSL cards uploaded yet.</p>
        )}
      </div>
    </div>
  );
};

export default ImageUploadForm;
