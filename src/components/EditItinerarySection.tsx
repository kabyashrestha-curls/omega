import React, { useEffect, useState } from 'react';

interface ItineraryItem {
  day: number;
  title: string;
  activities: string;
  maxElevation: number; // Ensure maxElevation is a number type
}

interface EditItinerarySectionProps {
  itinerary: string;
  setItinerary: (itinerary: string) => void;
}

const EditItinerarySection: React.FC<EditItinerarySectionProps> = ({ itinerary, setItinerary }) => {
  const [parsedItinerary, setParsedItinerary] = useState<ItineraryItem[]>([]);
  const [newItem, setNewItem] = useState<ItineraryItem>({
    day: 0,
    title: '',
    activities: '',
    maxElevation: 0, // Initialize as number
  });

  useEffect(() => {
    try {
      const parsed = JSON.parse(itinerary);
      setParsedItinerary(parsed);
    } catch (error) {
      console.error("Failed to parse itinerary JSON", error);
      setParsedItinerary([]);
    }
  }, [itinerary]);

  const updateItineraryString = (items: ItineraryItem[]) => {
    const itineraryString = JSON.stringify(items, null, 2);
    setItinerary(itineraryString);
  };

  const handleAddItem = () => {
    const nextDay = parsedItinerary.length ? Math.max(...parsedItinerary.map(item => item.day)) + 1 : 1;

    // Allow adding an item even if some fields are empty, but ensure maxElevation is a positive number if provided
    if (!parsedItinerary.some(item => item.day === nextDay)) {
      const updatedItem = {
        ...newItem,
        day: nextDay,
        maxElevation: newItem.maxElevation > 0 ? newItem.maxElevation : 0, // Set to 0 if not positive
      };
      const updatedItinerary = [...parsedItinerary, updatedItem];
      setParsedItinerary(updatedItinerary);
      updateItineraryString(updatedItinerary);
      setNewItem({ day: 0, title: '', activities: '', maxElevation: 0 }); // Reset fields
    } else {
      alert("Please ensure the day number is unique.");
    }
  };

  const handleEditItem = (index: number, field: keyof ItineraryItem, value: string | number) => {
    const updatedItems = [...parsedItinerary];
    
    // Validate Max Elevation input to be a positive number
    if (field === 'maxElevation') {
      const numValue = Number(value);
      if (numValue < 0) {
        alert("Max Elevation cannot be negative.");
        return; // Prevent update if the value is negative
      }
      updatedItems[index] = { ...updatedItems[index], [field]: numValue };
    } else {
      updatedItems[index] = { ...updatedItems[index], [field]: value };
    }

    setParsedItinerary(updatedItems);
    updateItineraryString(updatedItems);
  };

  const handleDeleteItem = (index: number) => {
    const updatedItems = parsedItinerary.filter((_, i) => i !== index);
    const reindexedItems = updatedItems.map((item, idx) => ({
      ...item,
      day: idx + 1,
    }));
    
    setParsedItinerary(reindexedItems);
    updateItineraryString(reindexedItems);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Parsed Itinerary</h2>
      {parsedItinerary.length > 0 ? (
        parsedItinerary.map((item, index) => (
          <div key={item.day} className="mb-4 p-4 border border-gray-300 rounded-lg">
            <h3 className="font-bold">Day {item.day}</h3>
            <div>
              <strong>Title:</strong>
              <input
                type="text"
                value={item.title}
                onChange={(e) => handleEditItem(index, 'title', e.target.value)}
                className="w-full px-2 py-1 border border-gray-300 rounded-lg mt-1"
              />
            </div>
            <div>
              <strong>Activities:</strong>
              <textarea
                value={item.activities}
                onChange={(e) => handleEditItem(index, 'activities', e.target.value)}
                className="w-full px-2 py-1 border border-gray-300 rounded-lg mt-1"
                rows={2}
              />
            </div>
            <div>
              <strong>Max Elevation:</strong>
              <input
                type="number"
                value={item.maxElevation}
                onChange={(e) => handleEditItem(index, 'maxElevation', e.target.value)}
                className="w-full px-2 py-1 border border-gray-300 rounded-lg mt-1"
                min={0} // Prevent negative input
              />
            </div>
            <button
              type="button" // Ensure this button does not trigger form submission
              onClick={() => handleDeleteItem(index)}
              className="mt-2 bg-red-600 text-white px-4 py-1 rounded-lg"
            >
              Delete Day
            </button>
          </div>
        ))
      ) : (
        <p>No itinerary available. Please enter a valid JSON itinerary.</p>
      )}

      <h3 className="font-bold mt-6">Add New Itinerary Item</h3>
      <div>
        <label htmlFor="title" className="block mt-2">Title</label>
        <input
          id="title"
          type="text"
          value={newItem.title}
          onChange={(e) => setNewItem((prev) => ({ ...prev, title: e.target.value }))}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div>
        <label htmlFor="activities" className="block mt-2">Activities</label>
        <textarea
          id="activities"
          value={newItem.activities}
          onChange={(e) => setNewItem((prev) => ({ ...prev, activities: e.target.value }))}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          rows={2}
        />
      </div>
      <div>
        <label htmlFor="maxElevation" className="block mt-2">Max Elevation</label>
        <input
          id="maxElevation"
          type="number" // Change to number type
          value={newItem.maxElevation}
          onChange={(e) => setNewItem((prev) => ({ ...prev, maxElevation: Math.max(0, Number(e.target.value)) }))}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          min={0} // Ensure the input cannot be negative
        />
      </div>
      <button
        type="button" // Ensure this button does not trigger form submission
        onClick={handleAddItem}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Add Itinerary Item
      </button>
    </div>
  );
};

export default EditItinerarySection;
