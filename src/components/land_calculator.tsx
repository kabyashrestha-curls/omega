"use client";
import React, { useState } from "react";

const LandConversion: React.FC = () => {
  // State for each unit
  const [bigha, setBigha] = useState<number>(0);
  const [kattha, setKattha] = useState<number>(0);
  const [dhur, setDhur] = useState<number>(0);
  const [ropani, setRopani] = useState<number>(0);
  const [aana, setAana] = useState<number>(0);
  const [paisa, setPaisa] = useState<number>(0);
  const [daam, setDaam] = useState<number>(0);

  // Conversion factors to square meters
  const conversionFactors = {
    bigha: 6772.63,
    kattha: 338.63,
    dhur: 16.93,
    ropani: 508.72,
    aana: 31.80,
    paisa: 7.95,
    daam: 1.99,
  };

  // Calculate total area in m²
  const totalSquareMeters =
    bigha * conversionFactors.bigha +
    kattha * conversionFactors.kattha +
    dhur * conversionFactors.dhur +
    ropani * conversionFactors.ropani +
    aana * conversionFactors.aana +
    paisa * conversionFactors.paisa +
    daam * conversionFactors.daam;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Land Area Conversion (to m²)</h2>

      {[
        { label: "Bigha", value: bigha, setter: setBigha },
        { label: "Kattha", value: kattha, setter: setKattha },
        { label: "Dhur", value: dhur, setter: setDhur },
        { label: "Ropani", value: ropani, setter: setRopani },
        { label: "Aana", value: aana, setter: setAana },
        { label: "Paisa", value: paisa, setter: setPaisa },
        { label: "Daam", value: daam, setter: setDaam },
      ].map((unit) => (
        <div key={unit.label} className="mb-3">
          <label className="block mb-1 font-medium">{unit.label}</label>
          <input
            type="number"
            min={0}
            value={unit.value}
            onChange={(e) => unit.setter(Number(e.target.value))}
            className="w-full p-2 border rounded"
          />
        </div>
      ))}

      <div className="mt-4 p-4 bg-gray-100 rounded-lg">
        <p className="font-bold text-lg">
          Total Area: {totalSquareMeters.toFixed(2)} m²
        </p>
      </div>
    </div>
  );
};

export default LandConversion;
