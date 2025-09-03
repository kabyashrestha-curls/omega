'use client';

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

type LocationsJSON = Record<string, Record<string, Record<string, string[]>>>;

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
  const [locations, setLocations] = useState<LocationsJSON>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/nepalLocations.json")
      .then(res => res.json())
      .then(setLocations)
      .catch(err => {
        console.error("Failed to load locations:", err);
        setLocations({});
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center text-gray-400">Loading locations…</div>;

  const provinceNames = Object.keys(locations);
  const districtNames = province ? Object.keys(locations[province] || {}) : [];
  const municipalityNames = province && district ? Object.keys(locations[province][district] || {}) : [];
  const wardNumbers = province && district && municipality ? locations[province][district][municipality] || [] : [];

  const selectClass =
    "w-full p-2 md:p-3 rounded-lg bg-stone-100 border border-stone-300 text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-slate-400 transition-all duration-200";

  const labelClass = "block mb-1 text-gray-700 font-medium text-xs md:text-sm";

  return (
    <div className="flex flex-wrap gap-3 justify-between">
      {/* Province */}
      <div className="flex-1 min-w-[120px]">
        <label className={labelClass}>Province</label>
        <select
          value={province}
          onChange={(e) => setProvince(e.target.value)}
          disabled={disabled}
          className={selectClass}
        >
          <option value="">Select Province</option>
          {provinceNames.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      {/* District */}
      <div className="flex-1 min-w-[120px]">
        <label className={labelClass}>District</label>
        <select
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          disabled={!province || disabled}
          className={selectClass}
        >
          <option value="">Select District</option>
          {districtNames.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      {/* Municipality */}
      <div className="flex-1 min-w-[140px]">
        <label className={labelClass}>Municipality</label>
        <select
          value={municipality}
          onChange={(e) => setMunicipality(e.target.value)}
          disabled={!district || disabled}
          className={selectClass}
        >
          <option value="">Select Municipality</option>
          {municipalityNames.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      {/* Ward */}
      <div className="flex-1 min-w-[80px]">
        <label className={labelClass}>Ward</label>
        <select
          value={ward}
          onChange={(e) => setWard(e.target.value)}
          disabled={!municipality || disabled}
          className={selectClass}
        >
          <option value="">Select Ward</option>
          {wardNumbers.map(w => <option key={w} value={w}>{w}</option>)}
        </select>
      </div>
    </div>
  );
}
