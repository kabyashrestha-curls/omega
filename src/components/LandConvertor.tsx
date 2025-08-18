"use client";
import React, { useState, useEffect } from "react";

const LandConversion: React.FC = () => {
  const [selectedUnit, setSelectedUnit] = useState<string>("Ropani");
  const [inputValue, setInputValue] = useState<number | "">("");
  const [totalArea, setTotalArea] = useState<number | null>(null);

  const conversionFactors: Record<string, number> = {
    Bigha: 6772.63,
    Kattha: 338.63,
    Dhur: 16.93,
    Ropani: 508.72,
    Aana: 31.8,
    Paisa: 7.95,
    Daam: 1.99,
  };

  useEffect(() => {
    if (inputValue === "" || inputValue < 0) {
      setTotalArea(null);
      return;
    }
    setTotalArea(Number(inputValue) * conversionFactors[selectedUnit]);
  }, [inputValue, selectedUnit]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 p-4">
      <div className="w-full max-w-md p-8 bg-gray-900 rounded-3xl shadow-lg flex flex-col gap-6 border border-gray-800">
        <h2 className="text-3xl font-semibold text-gray-100 text-center tracking-wide">
          Land Area Conversion
        </h2>

        {/* Input Row */}
        <div className="flex flex-col sm:flex-row gap-4 w-full">
          <select
            className="flex-1 w-full p-4 rounded-xl bg-gray-800 text-gray-100 placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-400 transition text-lg"
            value={selectedUnit}
            onChange={(e) => setSelectedUnit(e.target.value)}
          >
            {Object.keys(conversionFactors).map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>

          <input
            type="number"
            min={0}
            value={inputValue}
            onChange={(e) =>
              setInputValue(e.target.value === "" ? "" : Number(e.target.value))
            }
            placeholder="Enter value"
            className="flex-1 w-full p-4 rounded-xl bg-gray-800 text-gray-100 placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-400 transition text-lg"
          />
        </div>

        {/* Result */}
        {totalArea !== null && (
          <div className="mt-4 p-6 rounded-2xl bg-gray-800 text-gray-100 text-center font-semibold shadow-inner text-xl border border-gray-700">
            Total Area:{" "}
            <span className="text-sky-400 font-bold">{totalArea.toFixed(2)} m²</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default LandConversion;
