// pages/update-elevations.tsx
"use client"
import { useState } from 'react';

export default function UpdateElevationsPage() {
  const [updating, setUpdating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const updateElevations = async () => {
    setUpdating(true);
    setProgress(0);
    setError(null);

    try {
      const response = await fetch('/api/update-elevations', {
        method: 'POST',
      });

      if (response.ok) {
        const data = await response.json();
        setProgress(100); // Update progress to complete on success
      } else {
        throw new Error('Failed to update elevations');
      }
    } catch (err) {
      console.error("Error updating elevations:", err);
      setError("Error updating elevations. Please check the console for details.");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Update Elevations</h1>
      <button
        onClick={updateElevations}
        disabled={updating}
        className={`px-4 py-2 bg-blue-500 text-white rounded ${updating && "opacity-50 cursor-not-allowed"}`}
      >
        {updating ? "Updating..." : "Start Elevation Update"}
      </button>

      {updating && (
        <div className="mt-4">
          <p>Updating elevations...</p>
          <progress value={progress} max="100" className="w-full mb-2"></progress>
          <p>{progress}% complete</p>
        </div>
      )}

      {error && <p className="text-red-500 mt-4">{error}</p>}
    </div>
  );
}
