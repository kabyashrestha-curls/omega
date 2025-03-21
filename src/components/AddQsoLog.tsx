"use client";

import React, { useState, useEffect } from "react";

interface QsoLog {
  date: string;
  time: string;
  band: string;
  mode: string;
  operator_callsign: string;
  my_callsign: string;
  dxcc_entity: string;
  signal_report_sent: string;
  signal_report_received: string;
  notes?: string;
}

const AddQsoLog: React.FC = () => {
  const [formData, setFormData] = useState<QsoLog>({
    date: "",
    time: "",
    band: "",
    mode: "",
    operator_callsign: "",
    my_callsign: "",
    dxcc_entity: "",
    signal_report_sent: "",
    signal_report_received: "",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Pre-fill form with the last entry if available
  useEffect(() => {
    const savedLog = localStorage.getItem('lastQsoLog');
    if (savedLog) {
      setFormData(JSON.parse(savedLog));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
  
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert('Authorization token is missing.');
      setIsSubmitting(false);
      return;
    }
  
    try {
      const response = await fetch("/api/add-qso-log", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
  
      if (response.ok) {
        alert("QSO Log added successfully!");
        
        // Save the current form data (except optional fields) to localStorage for next time
        const { notes, ...rest } = formData;
        localStorage.setItem('lastQsoLog', JSON.stringify(rest));

        // Reset the optional field (notes), but keep other fields
        setFormData({
          ...rest,
          notes: "",
        });
      } else {
        alert("Failed to add QSO Log.");
      }
    } catch (error) {
      console.error("Error submitting QSO Log:", error);
      alert("An error occurred while submitting the log.");
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="max-w-full mx-auto  bg-slate-200 shadow-md p-8  ">
      <h2 className="text-2xl font-bold mb-4">Add QSO Log</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        
        {/* Date */}
        <div>
          <label htmlFor="date" className="block text-sm font-medium">
            Date
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg"
            required
          />
        </div>

        {/* Time */}
        <div>
          <label htmlFor="time" className="block text-sm font-medium">
            Time (UTC)
          </label>
          <input
            type="time"
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg"
            required
          />
        </div>

        {/* Band */}
        <div>
          <label htmlFor="band" className="block text-sm font-medium">
            Band
          </label>
          <select
            id="band"
            name="band"
            value={formData.band}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg"
            required
          >
            <option value="">Select Band</option>
            <option value="160m">160m</option>
            <option value="80m">80m</option>
            <option value="40m">40m</option>
            <option value="20m">20m</option>
            <option value="15m">15m</option>
            <option value="10m">10m</option>
            <option value="6m">6m</option>
          </select>
        </div>

        {/* Mode */}
        <div>
          <label htmlFor="mode" className="block text-sm font-medium">
            Mode
          </label>
          <select
            id="mode"
            name="mode"
            value={formData.mode}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg"
            required
          >
            <option value="">Select Mode</option>
            <option value="CW">CW</option>
            <option value="SSB">SSB</option>
            <option value="FT8">FT8</option>
            <option value="RTTY">RTTY</option>
            <option value="PSK31">PSK31</option>
          </select>
        </div>

        {/* Operator Callsign */}
        <div>
          <label htmlFor="operator_callsign" className="block text-sm font-medium">
            Operator Callsign
          </label>
          <input
            type="text"
            id="operator_callsign"
            name="operator_callsign"
            value={formData.operator_callsign}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg"
            required
          />
        </div>

        {/* My Callsign */}
        <div>
          <label htmlFor="my_callsign" className="block text-sm font-medium">
            My Callsign
          </label>
          <input
            type="text"
            id="my_callsign"
            name="my_callsign"
            value={formData.my_callsign}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg"
          />
        </div>

        {/* DXCC Entity */}
        <div>
          <label htmlFor="dxcc_entity" className="block text-sm font-medium">
            DXCC Entity
          </label>
          <input
            type="text"
            id="dxcc_entity"
            name="dxcc_entity"
            value={formData.dxcc_entity}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg"
            required
          />
        </div>

        {/* Signal Reports */}
        <div>
          <label htmlFor="signal_report_sent" className="block text-sm font-medium">
            Signal Report Sent
          </label>
          <input
            type="text"
            id="signal_report_sent"
            name="signal_report_sent"
            value={formData.signal_report_sent}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg"
            required
          />
        </div>
        
        <div>
          <label htmlFor="signal_report_received" className="block text-sm font-medium">
            Signal Report Received
          </label>
          <input
            type="text"
            id="signal_report_received"
            name="signal_report_received"
            value={formData.signal_report_received}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg"
            required
          />
        </div>

        {/* Notes */}
        <div className="col-span-3">
          <label htmlFor="notes" className="block text-sm font-medium">
            Notes (Optional)
          </label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg"
          />
        </div>

        {/* Submit Button */}
        <div className="col-span-3">
          <button
            type="submit"
            className={`w-full px-4 py-2 text-white rounded-lg ${
              isSubmitting ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Add QSO Log"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddQsoLog;
