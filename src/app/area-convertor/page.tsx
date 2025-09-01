"use client";
import { useState } from "react";
import LandConversion from "@/components/LandConvertor";
import ROICalculatorStandalone from "@/components/ROICalculatorStandalone";

export default function Home() {
  const [activeTab, setActiveTab] = useState<'land' | 'roi'>('land');

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-gray-200 rounded-xl p-1 flex">
            <button
              onClick={() => setActiveTab('land')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === 'land'
                  ? 'bg-white text-gray-900 shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Land Converter
            </button>
            <button
              onClick={() => setActiveTab('roi')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === 'roi'
                  ? 'bg-white text-gray-900 shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              ROI Calculator
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex justify-center">
          {activeTab === 'land' ? <LandConversion /> : <ROICalculatorStandalone />}
        </div>
      </div>
    </div>
  );
}
  