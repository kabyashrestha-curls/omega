"use client";
import { useEffect, useState } from "react";

interface Donor {
  id: number;
  callsign: string;
  name: string;
  created_at: string;
}

const DonorList = () => {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDonors();
  }, []);

  const fetchDonors = async () => {
    try {
      const response = await fetch("/api/add-donors");
      const data = await response.json();
      setDonors(data);
    } catch (err) {
      setError("Failed to load donors");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-red-600 shadow-md rounded-md mt-7">
      <h2 className="text-2xl font-bold text-center mb-4">F4HEC Donors</h2>

      {loading ? (
        <p className="text-gray-600 text-center">Loading donors...</p>
      ) : error ? (
        <p className="text-red-500 text-center">{error}</p>
      ) : donors.length === 0 ? (
        <p className="text-gray-500 text-center">No donors yet.</p>
      ) : (
        <ul className="space-y-2">
          {donors.map((donor) => (
            <li key={donor.id} className="border p-2 rounded-md">
              <strong>{donor.callsign}</strong> - {donor.name}
              <span className="block text-sm text-gray-300">
                {new Date(donor.created_at).toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DonorList;
