"use client";

import { useEffect, useState } from "react";

interface Props {
  province: string;
  setProvince: (val: string) => void;
  district: string;
  setDistrict: (val: string) => void;
  municipality: string;
  setMunicipality: (val: string) => void;
  ward: string;
  setWard: (val: string) => void;
  disabled?: boolean;
}

interface LocationJSON {
  [province: string]: {
    [district: string]: {
      [municipality: string]: string[]; // wards as strings
    };
  };
}

export default function LocationSelector({
  province,
  setProvince,
  district,
  setDistrict,
  municipality,
  setMunicipality,
  ward,
  setWard,
  disabled = false,
}: Props) {
  const [locations, setLocations] = useState<LocationJSON>({});

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const res = await fetch("/nepalLocations.json");
        const data: LocationJSON = await res.json();
        setLocations(data);
      } catch (err) {
        console.error("Failed to load Nepal locations JSON:", err);
      }
    };
    fetchLocations();
  }, []);

  const districts = province ? Object.keys(locations[province] || {}) : [];
  const municipalities = district
    ? Object.keys(locations[province]?.[district] || {})
    : [];
  const wards = municipality
    ? locations[province]?.[district]?.[municipality] || []
    : [];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Province */}
      <div>
        <label className="block text-slate-700">Province</label>
        <select
          value={province}
          onChange={(e) => {
            setProvince(e.target.value);
            setDistrict("");
            setMunicipality("");
            setWard("");
          }}
          disabled={disabled || !Object.keys(locations).length}
          className="w-full p-2 border border-gray-300 rounded-lg bg-white"
        >
          <option value="">Select Province</option>
          {Object.keys(locations).map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      {/* District */}
      <div>
        <label className="block text-slate-700">District</label>
        <select
          value={district}
          onChange={(e) => {
            setDistrict(e.target.value);
            setMunicipality("");
            setWard("");
          }}
          disabled={disabled || !province}
          className="w-full p-2 border border-gray-300 rounded-lg bg-white"
        >
          <option value="">Select District</option>
          {districts.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* Municipality */}
      <div>
        <label className="block text-slate-700">Municipality</label>
        <select
          value={municipality}
          onChange={(e) => {
            setMunicipality(e.target.value);
            setWard("");
          }}
          disabled={disabled || !district}
          className="w-full p-2 border border-gray-300 rounded-lg bg-white"
        >
          <option value="">Select Municipality</option>
          {municipalities.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* Ward */}
      <div>
        <label className="block text-slate-700">Ward</label>
        <select
          value={ward}
          onChange={(e) => setWard(e.target.value)}
          disabled={disabled || !municipality}
          className="w-full p-2 border border-gray-300 rounded-lg bg-white"
        >
          <option value="">Select Ward</option>
          {wards.map((w) => (
            <option key={w} value={w}>
              {w}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
