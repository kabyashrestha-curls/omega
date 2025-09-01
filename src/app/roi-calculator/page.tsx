"use client";

import { useState } from "react";
import ROICalculator from "@/components/ROICalculator";

export default function ROICalculatorPage() {
  const [isOpen, setIsOpen] = useState(true); // control visibility

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <button
        className="bg-blue-600 text-white px-6 py-3 rounded-lg mb-4"
        onClick={() => setIsOpen(true)}
      >
        Open ROI Calculator
      </button>

      <ROICalculator
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}
