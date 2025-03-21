"use client";
import { useEffect, useState } from "react";

interface QslCard {
  id: number;
  callsign: string;
  image_url: string;
  uploaded_at: string;
}

const QslGallery = () => {
  const [qslCards, setQslCards] = useState<QslCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    fetchQslCards();
  }, []);

  const fetchQslCards = async () => {
    try {
      const response = await fetch("/api/qsl-gallery");
      const data = await response.json();
      setQslCards(data);
    } catch (err) {
      setError("Failed to load QSL cards");
    } finally {
      setLoading(false);
    }
  };

  // Handle image click to open in modal
  const handleImageClick = (index: number) => {
    setSelectedIndex(index);
  };

  // Handle closing the modal
  const handleCloseModal = () => {
    setSelectedIndex(null);
  };

  // Navigate to next card
  const handleNext = () => {
    if (selectedIndex !== null && selectedIndex < qslCards.length - 1) {
      setSelectedIndex(selectedIndex + 1);
    }
  };

  // Navigate to previous card
  const handlePrev = () => {
    if (selectedIndex !== null && selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gray-800 text-white shadow-md">
      <h2 className="text-2xl font-bold text-center mb-4">QSL Card Gallery</h2>

      <div className="flex">
        {/* Left Area for QSL Cards */}
        <div className="flex-1">
          {loading ? (
            <p className="text-gray-400 text-center">Loading QSL cards...</p>
          ) : error ? (
            <p className="text-red-500 text-center">{error}</p>
          ) : qslCards.length === 0 ? (
            <p className="text-gray-400 text-center">No QSL cards yet.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {qslCards.map((card, index) => (
                <div key={card.id} className="border p-2 rounded-md bg-gray-700">
                  <img
                    src={card.image_url}
                    alt={`QSL Card - ${card.callsign}`}
                    className="w-full h-auto rounded-md cursor-pointer"
                    onClick={() => handleImageClick(index)} // Pass index here
                  />
                  <p className="text-center mt-2 text-sm">{card.callsign}</p>
                  <span className="block text-xs text-gray-400 text-center">
                    {new Date(card.uploaded_at).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Sidebar (25% width) */}
        <div className="w-1/4 p-4 bg-gray-700 rounded-md ml-4"></div>
      </div>

      {/* Modal for Full-size Image */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
          onClick={handleCloseModal}
        >
          <div
            className="relative bg-gray-800 p-4 rounded-md"
            onClick={(e) => e.stopPropagation()} // Prevent click from closing the modal
          >
            <img
              src={qslCards[selectedIndex].image_url}
              alt={`QSL Card - ${qslCards[selectedIndex].callsign}`}
              className="max-w-full max-h-[80vh] object-contain rounded-md"
            />
            <div className="absolute top-1/2 left-0 transform -translate-y-1/2 p-2">
              <button
                onClick={handlePrev}
                className="bg-gray-600 text-white rounded-full p-2 hover:bg-gray-500"
                disabled={selectedIndex === 0}
              >
                &lt;
              </button>
            </div>
            <div className="absolute top-1/2 right-0 transform -translate-y-1/2 p-2">
              <button
                onClick={handleNext}
                className="bg-gray-600 text-white rounded-full p-2 hover:bg-gray-500"
                disabled={selectedIndex === qslCards.length - 1}
              >
                &gt;
              </button>
            </div>
            <button
              onClick={handleCloseModal}
              className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-2"
            >
              X
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QslGallery;
