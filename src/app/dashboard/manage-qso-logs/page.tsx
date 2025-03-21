"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import jwt from "jsonwebtoken";
import Link from "next/link";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiPlus, FiTrash2, FiEdit } from "react-icons/fi";

interface QsoLog {
  id: number;
  date: string;
  time: string;
  band: string;
  mode: string;
  operator_callsign: string;
  my_callsign: string;
  dxcc_entity: string;
  signal_report_sent: string;
  signal_report_received: string;
  notes: string;
  created_at: string;
}

export default function ManageQsoLogs() {
  const [user, setUser] = useState<{ userId: number; email: string } | null>(null);
  const [qsoLogs, setQsoLogs] = useState<QsoLog[]>([]);
  const [filteredQsoLogs, setFilteredQsoLogs] = useState<QsoLog[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedMode, setSelectedMode] = useState<string>("");
  const [selectedBand, setSelectedBand] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decodedUser = jwt.decode(token) as { userId: number; email: string };
        setUser(decodedUser);
        fetchQsoLogs(decodedUser.userId, token);
      } catch (error) {
        console.error("Token decoding error:", error);
        toast.error("Session expired. Please log in again.");
        router.push("/login");
      }
    } else {
      toast.warn("Please log in to manage your QSO logs.");
      router.push("/login");
    }
  }, [router]);

  const fetchQsoLogs = async (userId: number, token: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/get-qso-logs?userId=${userId}&limit=1100`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setQsoLogs(data.listings);
        setFilteredQsoLogs(data.listings);
      } else {
        throw new Error("Failed to fetch QSO logs");
      }
    } catch (error) {
      toast.error("Failed to load QSO logs. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteQsoLog = async (qsoLogId: number) => {
    try {
      const res = await fetch(`/api/delete-qso-log/${qsoLogId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (res.ok) {
        toast.success("QSO log deleted successfully!");
        setQsoLogs((prevLogs) => {
          const updatedLogs = prevLogs.filter((log) => log.id !== qsoLogId);
          setFilteredQsoLogs(updatedLogs);
          return updatedLogs;
        });
      } else {
        const errorData = await res.json();
        toast.error(`Failed to delete QSO log: ${errorData.error}`);
      }
    } catch (error) {
      console.error("Error deleting QSO log:", error);
      toast.error("An error occurred while deleting the QSO log. Please try again.");
    }
  };

  useEffect(() => {
    const filtered = qsoLogs.filter((log) => {
      const operatorCallsign = log.operator_callsign || "";
      const myCallsign = log.my_callsign || "";
      const dxccEntity = log.dxcc_entity || "";

      // Check if the log matches the filters
      const matchesSearchQuery =
        operatorCallsign.toLowerCase().includes(searchQuery.toLowerCase()) ||
        myCallsign.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dxccEntity.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDate = selectedDate ? log.date === selectedDate : true;
      const matchesMode = selectedMode ? log.mode === selectedMode : true;
      const matchesBand = selectedBand ? log.band === selectedBand : true;

      return matchesSearchQuery && matchesDate && matchesMode && matchesBand;
    });

    setFilteredQsoLogs(filtered);
  }, [searchQuery, selectedDate, selectedMode, selectedBand, qsoLogs]);

  return (
    <div className="bg-gray-800 p-8 shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl text-white font-bold">Manage QSO Logs</h1>

        <Link href="/dashboard/add-qso-log">
          <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded flex items-center">
            <FiPlus className="inline-block mr-2" /> Add QSO Log
          </button>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-6">
  {/* Search Bar */}
  <input
    type="text"
    placeholder="Search QSO logs"
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    className="p-2 rounded w-full sm:w-1/4"
  />

  {/* Date Filter */}
  <input
    type="date"
    value={selectedDate}
    onChange={(e) => setSelectedDate(e.target.value)}
    className="p-2 rounded w-full sm:w-1/4"
  />

  {/* Mode Filter */}
  <select
    value={selectedMode}
    onChange={(e) => setSelectedMode(e.target.value)}
    className="p-2 rounded w-full sm:w-1/4"
  >
    <option value="">Select Mode</option>
    <option value="CW">CW</option>
    <option value="SSB">SSB</option>
    <option value="FT8">FT8</option>
    <option value="RTTY">RTTY</option>
    <option value="PSK31">PSK31</option>
    <option value="FM">FM</option>
    <option value="AM">AM</option>
    <option value="DIGI">DIGI</option>
    <option value="Other">Other</option>
  </select>

  {/* Band Filter */}
  <select
    value={selectedBand}
    onChange={(e) => setSelectedBand(e.target.value)}
    className="p-2 rounded w-full sm:w-1/4"
  >
    <option value="">Select Band</option>
    <option value="160m">160m</option>
    <option value="80m">80m</option>
    <option value="40m">40m</option>
    <option value="30m">30m</option>
    <option value="20m">20m</option>
    <option value="17m">17m</option>
    <option value="15m">15m</option>
    <option value="12m">12m</option>
    <option value="10m">10m</option>
    <option value="6m">6m</option>
    <option value="2m">2m</option>
    <option value="70cm">70cm</option>
    <option value="Other">Other</option>
  </select>
</div>


      {isLoading ? (
        <p className="text-white">Loading...</p>
      ) : (
        <div className="space-y-4">
          {filteredQsoLogs && filteredQsoLogs.length === 0 ? (
            <p className="text-white">No logs found.</p>
          ) : (
            filteredQsoLogs.map((log) => (
              <div
                key={log.id}
                className="bg-gray-700 p-4 rounded-lg shadow-md flex justify-between items-center"
              >
                <div>
                  <p className="text-white font-semibold">
                    {log.operator_callsign} - {log.my_callsign}
                  </p>
                  <p className="text-gray-400">{log.dxcc_entity}</p>
                  <p className="text-sm text-gray-300">
                    Date: {log.date} Time: {log.time}
                  </p>
                  <p className="text-sm text-gray-300">
                    Band: {log.band} Mode: {log.mode}
                  </p>
                </div>

                <div className="flex space-x-4">
                  <Link href={`/dashboard/edit-qso-log/${log.id}`}>
                    <button className="text-blue-500 hover:text-blue-600">
                      <FiEdit />
                    </button>
                  </Link>

                  <button
                    onClick={() => handleDeleteQsoLog(log.id)}
                    className="text-red-500 hover:text-red-600"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <ToastContainer />
    </div>
  );
}
