"use client";
import { useState, useEffect } from "react";

interface Donor {
  id: number;
  callsign: string;
  name: string;
  created_at: string;
}

const DonorForm = () => {
  const [callsign, setCallsign] = useState("");
  const [name, setName] = useState("");
  const [donors, setDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingDonor, setEditingDonor] = useState<Donor | null>(null);

  // Fetch donors from the API
  useEffect(() => {
    fetchDonors();
  }, []);

  const fetchDonors = async () => {
    try {
      const response = await fetch("/api/add-donors");
      const data = await response.json();
      setDonors(data);
    } catch (err) {
      console.error("Error fetching donors:", err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!callsign || !name) {
      setError("Both fields are required.");
      setLoading(false);
      return;
    }

    try {
      if (editingDonor) {
        // Update existing donor
        const response = await fetch(`/api/add-donors/${editingDonor.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ callsign, name }),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Error updating donor");

        // Update donor in the list
        setDonors(
          donors.map((donor) =>
            donor.id === editingDonor.id ? { ...donor, callsign, name } : donor
          )
        );
        setEditingDonor(null); // Clear the editing state
      } else {
        // Add new donor
        const response = await fetch("/api/add-donors", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ callsign, name }),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Error adding donor");

        setDonors([data, ...donors]); // Add new donor to the list
      }

      // Clear form after submission
      setCallsign("");
      setName("");
    } catch (err: any) {
      setError(err.message);
    }

    setLoading(false);
  };

  // Function to handle donor deletion with confirmation
  const handleDelete = async (id: number) => {
    // Show confirmation dialog
    const confirmed = window.confirm("Are you sure you want to delete this donor?");
    
    if (!confirmed) {
      return; // Exit if user cancels the deletion
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/add-donors/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (response.ok) {
        setDonors(donors.filter((donor) => donor.id !== id)); // Remove donor from list
      } else {
        throw new Error(data.error || "Error deleting donor");
      }
    } catch (err: any) {
      setError(err.message);
    }
    setLoading(false);
  };

  // Function to set the donor as the one being edited
  const handleEdit = (donor: Donor) => {
    setEditingDonor(donor);
    setCallsign(donor.callsign);
    setName(donor.name);
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-md rounded-md">
      <h2 className="text-2xl font-bold text-center mb-4">Supporters of F4HEC</h2>

      {/* Donor Form */}
      <form onSubmit={handleSubmit} className="mb-6">
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <input
          type="text"
          placeholder="Callsign"
          value={callsign}
          onChange={(e) => setCallsign(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md mb-2"
        />

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md mb-2"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          {loading ? "Submitting..." : editingDonor ? "Update Donor" : "Add Donor"}
        </button>
      </form>

      {/* Donor List */}
      <div>
        <h3 className="text-lg font-semibold mb-2">Recent Donors</h3>
        <ul className="space-y-2">
          {donors.length === 0 && <p className="text-gray-500">No donors yet.</p>}
          {donors.map((donor) => (
            <li key={donor.id} className="border p-2 rounded-md">
              <strong>{donor.callsign}</strong> - {donor.name}
              <span className="block text-sm text-gray-500">{new Date(donor.created_at).toLocaleString()}</span>

              {/* Update and Delete Buttons */}
              <div className="mt-2 flex space-x-2">
                <button
                  onClick={() => handleEdit(donor)}
                  className="bg-yellow-500 text-white py-1 px-3 rounded-md hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(donor.id)}
                  className="bg-red-600 text-white py-1 px-3 rounded-md hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DonorForm;
