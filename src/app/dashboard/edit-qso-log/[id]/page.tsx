"use client";
import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import "react-quill/dist/quill.snow.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ImageUploader from "@/components/dashboard/edit-listing/ImageUploader"; // Unused, you can remove if not needed.

const EditQsoLog: React.FC = () => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [band, setBand] = useState("");
  const [mode, setMode] = useState("");
  const [operatorCallSign, setOperatorCallSign] = useState<string | null>(null);
  const [myCallSign, setMyCallSign] = useState<string | null>(null); // Added 'my_callsign' state
  const [dxccEntity, setDxccEntity] = useState("");
  const [signalReportSent, setSignalReportSent] = useState("");
  const [signalReportReceived, setSignalReportReceived] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
    if (!id) {
      router.push("/login");
      return;
    }

    const token = localStorage.getItem("token");
    if (token) {
      fetchLog(id, token);
    } else {
      router.push("/login");
    }
  }, [router, params]);

  const fetchLog = async (logId: string, token: string) => {
    try {
      const res = await fetch(`/api/get-qso-log/${logId}`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        const data = await res.json();
        console.log("Fetched QSO Log:", data); // Log the whole response

        // Convert the date to 'YYYY-MM-DD' format for the date input
        const formattedDate = data.date
          ? new Date(data.date).toISOString().split("T")[0]
          : "";

        setDate(formattedDate);
        setTime(data.time || "");
        setBand(data.band || "");
        setMode(data.mode || "");
        setOperatorCallSign(data.operator_callsign || "");
        setMyCallSign(data.my_callsign || "");
        setDxccEntity(data.dxcc_entity || "");
        setSignalReportSent(data.signal_report_sent || "");
        setSignalReportReceived(data.signal_report_received || "");
        setNotes(data.notes || "");
      } else {
        toast.error("Failed to fetch QSO log data");
      }
    } catch (error) {
      toast.error("Error fetching QSO log data");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
  
    // Combine date and time into one UTC string
    const utcDateTime = new Date(`${date}T${time}Z`).toISOString(); // Convert to ISO string in UTC
    
    // Prepare the data as a JSON object
    const formData = {
      date: utcDateTime.split('T')[0], // Date only in UTC (YYYY-MM-DD)
      time: utcDateTime.split('T')[1].split('.')[0], // Time in UTC (HH:MM:SS)
      band,
      mode,
      operator_callsign: operatorCallSign || '',
      my_callsign: myCallSign || '',
      dxcc_entity: dxccEntity,
      signal_report_sent: signalReportSent,
      signal_report_received: signalReportReceived,
      notes,
    };
  
    const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
    const token = localStorage.getItem('token');
  
    try {
      const res = await fetch(`/api/update-qso-log/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json', // Ensure content type is JSON
        },
        body: JSON.stringify(formData), // Send the form data as JSON
      });
  
      if (res.ok) {
        toast.success('QSO Log updated successfully');
      } else {
        toast.error('Failed to update QSO Log');
      }
    } catch (error) {
      toast.error('Error updating QSO Log');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  

  return (
    <>
      <ToastContainer />
      <div className="container mx-auto px-4 py-8 bg-slate-200">
        <h1 className="text-3xl font-bold mb-8">Edit QSO Log</h1>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* Date */}
          <div>
            <label
              htmlFor="date"
              className="block text-sm font-medium text-gray-700"
            >
              Date
            </label>
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>

          {/* Time */}
          <div>
            <label
              htmlFor="time"
              className="block text-sm font-medium text-gray-700"
            >
              Time
            </label>
            <input
              type="time"
              id="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>

          {/* Band */}
          <div>
            <label
              htmlFor="band"
              className="block text-sm font-medium text-gray-700"
            >
              Band
            </label>
            <input
              type="text"
              id="band"
              value={band}
              onChange={(e) => setBand(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>

          {/* Mode */}
          <div>
            <label
              htmlFor="mode"
              className="block text-sm font-medium text-gray-700"
            >
              Mode
            </label>
            <input
              type="text"
              id="mode"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>

          {/* Operator Callsign */}
          <div>
            <label
              htmlFor="operatorCallSign"
              className="block text-sm font-medium text-gray-700"
            >
              Operator Callsign
            </label>
            <input
              type="text"
              id="operatorCallSign"
              value={operatorCallSign || ""}
              onChange={(e) => setOperatorCallSign(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>

          {/* My Callsign */}
          <div>
            <label
              htmlFor="myCallSign"
              className="block text-sm font-medium text-gray-700"
            >
              My Callsign
            </label>
            <input
              type="text"
              id="myCallSign"
              value={myCallSign || ""}
              onChange={(e) => setMyCallSign(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>

          {/* DXCC Entity */}
          <div>
            <label
              htmlFor="dxccEntity"
              className="block text-sm font-medium text-gray-700"
            >
              DXCC Entity
            </label>
            <input
              type="text"
              id="dxccEntity"
              value={dxccEntity}
              onChange={(e) => setDxccEntity(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>

          {/* Signal Report Sent */}
          <div>
            <label
              htmlFor="signalReportSent"
              className="block text-sm font-medium text-gray-700"
            >
              Signal Report Sent
            </label>
            <input
              type="text"
              id="signalReportSent"
              value={signalReportSent}
              onChange={(e) => setSignalReportSent(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>

          {/* Signal Report Received */}
          <div>
            <label
              htmlFor="signalReportReceived"
              className="block text-sm font-medium text-gray-700"
            >
              Signal Report Received
            </label>
            <input
              type="text"
              id="signalReportReceived"
              value={signalReportReceived}
              onChange={(e) => setSignalReportReceived(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>

          {/* Notes */}
          <div className="col-span-3">
            <label
              htmlFor="notes"
              className="block text-sm font-medium text-gray-700"
            >
              Notes
            </label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
              rows={4}
            />
          </div>

          {/* Submit */}
          <div className="col-span-3 flex justify-end mt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 bg-blue-600 text-white rounded-md"
            >
              {isSubmitting ? "Updating..." : "Update Log"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default EditQsoLog;
