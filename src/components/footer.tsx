"use client";
import Link from "next/link";
import ROICalculatorButton from "./ROICalculatorButton";
import { useState } from "react";
import { FaCalculator } from "react-icons/fa";

export function Footer() {
  const [showROICalculator, setShowROICalculator] = useState(false);
  const [showAreaConverter, setShowAreaConverter] = useState(false);
  const [roiData, setRoiData] = useState({
    propertyValue: '',
    downPayment: '',
    loanAmount: '',
    monthlyRent: '',
    monthlyExpenses: '',
    propertyTax: '',
    insurance: '',
    maintenance: '',
    vacancyRate: '',
    appreciationRate: ''
  });
  const [areaData, setAreaData] = useState({
    inputValue: '',
    fromUnit: 'sqft',
    toUnit: 'sqm'
  });

  const calculateROI = () => {
    const pv = parseFloat(roiData.propertyValue) || 0;
    const dp = parseFloat(roiData.downPayment) || 0;
    const la = parseFloat(roiData.loanAmount) || 0;
    const mr = parseFloat(roiData.monthlyRent) || 0;
    const me = parseFloat(roiData.monthlyExpenses) || 0;
    const pt = parseFloat(roiData.propertyTax) || 0;
    const ins = parseFloat(roiData.insurance) || 0;
    const maint = parseFloat(roiData.maintenance) || 0;
    const vr = parseFloat(roiData.vacancyRate) || 0;
    const ar = parseFloat(roiData.appreciationRate) || 0;

    const annualRent = mr * 12;
    const annualExpenses = (me + pt/12 + ins/12 + maint/12) * 12;
    const vacancyLoss = annualRent * (vr / 100);
    const netOperatingIncome = annualRent - annualExpenses - vacancyLoss;
    const cashOnCashROI = (netOperatingIncome / dp) * 100;
    const totalROI = ((netOperatingIncome + (pv * ar / 100)) / dp) * 100;

    return {
      annualRent,
      annualExpenses,
      vacancyLoss,
      netOperatingIncome,
      cashOnCashROI,
      totalROI
    };
  };

  const convertArea = () => {
    const value = parseFloat(areaData.inputValue) || 0;
    let result = 0;
    
    // Convert to square meters first, then to target unit
    let sqm = 0;
    
    switch (areaData.fromUnit) {
      case 'sqft':
        sqm = value * 0.092903;
        break;
      case 'sqm':
        sqm = value;
        break;
      case 'acres':
        sqm = value * 4046.86;
        break;
      case 'hectares':
        sqm = value * 10000;
        break;
      case 'sqyd':
        sqm = value * 0.836127;
        break;
      case 'sqkm':
        sqm = value * 1000000;
        break;
    }
    
    switch (areaData.toUnit) {
      case 'sqft':
        result = sqm * 10.7639;
        break;
      case 'sqm':
        result = sqm;
        break;
      case 'acres':
        result = sqm / 4046.86;
        break;
      case 'hectares':
        result = sqm / 10000;
        break;
      case 'sqyd':
        result = sqm * 1.19599;
        break;
      case 'sqkm':
        result = sqm / 1000000;
        break;
    }
    
    return result;
  };

  const handleInputChange = (field: string, value: string) => {
    setRoiData(prev => ({ ...prev, [field]: value }));
  };

  const handleAreaInputChange = (field: string, value: string) => {
    setAreaData(prev => ({ ...prev, [field]: value }));
  };

  const results = calculateROI();
  const areaResult = convertArea();

  return (
    <footer className="bg-slate-950 text-stone-500 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
        {/* Links */}
        <div className="flex flex-wrap gap-6 text-[10px] font-semibold uppercase tracking-wider">
          <Link href="/about" className="hover:text-lime-400 transition-all duration-300">
            About Us
          </Link>
          <Link href="/privacy-policy" className="hover:text-lime-400 transition-all duration-300">
            Privacy Policy
          </Link>
          <Link href="/cookie-settings" className="hover:text-lime-400 transition-all duration-300">
            Cookie Settings
          </Link>
          <Link href="/terms" className="hover:text-lime-400 transition-all duration-300">
            Terms of Use
          </Link>
          <button
            onClick={() => setShowROICalculator(!showROICalculator)}
            className="hover:text-lime-400 transition-all duration-300 cursor-pointer"
          >
            ROI Calculator
          </button>
          <button
            onClick={() => setShowAreaConverter(!showAreaConverter)}
            className="hover:text-lime-400 transition-all duration-300 cursor-pointer"
          >
            Area Converter
          </button>
        </div>

        {/* Copyright */}
        <p className="text-[10px] text-stone-500 font-medium">
          &copy; 2006 - {new Date().getFullYear()} Omega Real Homes. All rights reserved.
        </p>
      </div>

      {/* ROI Calculator Section */}
      {showROICalculator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="absolute inset-0" onClick={() => setShowROICalculator(false)} />
          
          <div className="relative z-10 w-full max-w-2xl mx-auto px-4">
            <div className="bg-slate-900 rounded-xl p-6 border border-gray-700">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-lime-400 flex items-center">
                  <FaCalculator className="mr-2" />
                  ROI Calculator
                </h3>
                <button
                  onClick={() => setShowROICalculator(false)}
                  className="text-stone-400 hover:text-lime-400 text-2xl font-bold transition-colors"
                >
                  ×
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Input Section */}
                <div className="space-y-4">
                  <h4 className="text-lime-400 font-semibold border-b border-gray-700 pb-2">Property Details</h4>
                  <div>
                    <label className="block text-sm text-stone-400 mb-1">Property Value</label>
                    <input
                      type="number"
                      value={roiData.propertyValue}
                      onChange={(e) => handleInputChange('propertyValue', e.target.value)}
                      className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-lime-500 focus:outline-none"
                      placeholder="1000000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-stone-400 mb-1">Down Payment</label>
                    <input
                      type="number"
                      value={roiData.downPayment}
                      onChange={(e) => handleInputChange('downPayment', e.target.value)}
                      className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-lime-500 focus:outline-none"
                      placeholder="200000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-stone-400 mb-1">Loan Amount</label>
                    <input
                      type="number"
                      value={roiData.loanAmount}
                      onChange={(e) => handleInputChange('loanAmount', e.target.value)}
                      className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-lime-500 focus:outline-none"
                      placeholder="800000"
                    />
                  </div>
                </div>

                {/* Output Section */}
                <div className="space-y-4">
                  <h4 className="text-lime-400 font-semibold border-b border-gray-700 pb-2">Monthly Income</h4>
                  <div>
                    <label className="block text-sm text-stone-400 mb-1">Monthly Rent</label>
                    <input
                      type="number"
                      value={roiData.monthlyRent}
                      onChange={(e) => handleInputChange('monthlyRent', e.target.value)}
                      className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-lime-500 focus:outline-none"
                      placeholder="5000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-stone-400 mb-1">Monthly Expenses</label>
                    <input
                      type="number"
                      value={roiData.monthlyExpenses}
                      onChange={(e) => handleInputChange('monthlyExpenses', e.target.value)}
                      className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-lime-500 focus:outline-none"
                      placeholder="1000"
                    />
                  </div>
                </div>

                {/* Property Tax, Insurance, Maintenance */}
                <div className="space-y-4">
                  <h4 className="text-lime-400 font-semibold border-b border-gray-700 pb-2">Monthly Expenses (Continued)</h4>
                  <div>
                    <label className="block text-sm text-stone-400 mb-1">Property Tax</label>
                    <input
                      type="number"
                      value={roiData.propertyTax}
                      onChange={(e) => handleInputChange('propertyTax', e.target.value)}
                      className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-lime-500 focus:outline-none"
                      placeholder="1000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-stone-400 mb-1">Insurance</label>
                    <input
                      type="number"
                      value={roiData.insurance}
                      onChange={(e) => handleInputChange('insurance', e.target.value)}
                      className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-lime-500 focus:outline-none"
                      placeholder="500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-stone-400 mb-1">Maintenance</label>
                    <input
                      type="number"
                      value={roiData.maintenance}
                      onChange={(e) => handleInputChange('maintenance', e.target.value)}
                      className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-lime-500 focus:outline-none"
                      placeholder="1000"
                    />
                  </div>
                </div>

                {/* Vacancy Rate, Appreciation Rate */}
                <div className="space-y-4">
                  <h4 className="text-lime-400 font-semibold border-b border-gray-700 pb-2">Other Factors</h4>
                  <div>
                    <label className="block text-sm text-stone-400 mb-1">Vacancy Rate</label>
                    <input
                      type="number"
                      value={roiData.vacancyRate}
                      onChange={(e) => handleInputChange('vacancyRate', e.target.value)}
                      className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-lime-500 focus:outline-none"
                      placeholder="5"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-stone-400 mb-1">Appreciation Rate</label>
                    <input
                      type="number"
                      value={roiData.appreciationRate}
                      onChange={(e) => handleInputChange('appreciationRate', e.target.value)}
                      className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-lime-500 focus:outline-none"
                      placeholder="3"
                    />
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="mt-6">
                <h4 className="text-lime-400 font-semibold border-b border-gray-700 pb-2 mb-3">Results</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="bg-slate-800 rounded-lg p-4 text-center">
                    <p className="text-sm text-stone-400">Annual Rent</p>
                    <p className="text-2xl font-bold text-lime-400">${results.annualRent.toLocaleString()}</p>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-4 text-center">
                    <p className="text-sm text-stone-400">Annual Expenses</p>
                    <p className="text-2xl font-bold text-lime-400">${results.annualExpenses.toLocaleString()}</p>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-4 text-center">
                    <p className="text-sm text-stone-400">Vacancy Loss</p>
                    <p className="text-2xl font-bold text-lime-400">${results.vacancyLoss.toLocaleString()}</p>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-4 text-center">
                    <p className="text-sm text-stone-400">Net Operating Income</p>
                    <p className="text-2xl font-bold text-lime-400">${results.netOperatingIncome.toLocaleString()}</p>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-4 text-center">
                    <p className="text-sm text-stone-400">Cash on Cash ROI</p>
                    <p className="text-2xl font-bold text-lime-400">{results.cashOnCashROI.toFixed(2)}%</p>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-4 text-center">
                    <p className="text-sm text-stone-400">Total ROI</p>
                    <p className="text-2xl font-bold text-lime-400">{results.totalROI.toFixed(2)}%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Area Converter Section */}
      {showAreaConverter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="absolute inset-0" onClick={() => setShowAreaConverter(false)} />
          
          <div className="relative z-10 w-full max-w-2xl mx-auto px-4">
            <div className="bg-slate-900 rounded-xl p-6 border border-gray-700">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-lime-400 flex items-center">
                  <FaCalculator className="mr-2" />
                  Area Converter
                </h3>
                <button
                  onClick={() => setShowAreaConverter(false)}
                  className="text-stone-400 hover:text-lime-400 text-2xl font-bold transition-colors"
                >
                  ×
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Input Section */}
                <div className="space-y-4">
                  <h4 className="text-lime-400 font-semibold border-b border-gray-700 pb-2">Convert From</h4>
                  <div>
                    <label className="block text-sm text-stone-400 mb-1">Value</label>
                    <input
                      type="number"
                      value={areaData.inputValue}
                      onChange={(e) => handleAreaInputChange('inputValue', e.target.value)}
                      className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-lime-500 focus:outline-none"
                      placeholder="100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-stone-400 mb-1">From Unit</label>
                    <select
                      value={areaData.fromUnit}
                      onChange={(e) => handleAreaInputChange('fromUnit', e.target.value)}
                      className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-lime-500 focus:outline-none"
                    >
                      <option value="sqft">Square Feet (sq ft)</option>
                      <option value="sqm">Square Meters (sq m)</option>
                      <option value="acres">Acres</option>
                      <option value="hectares">Hectares</option>
                      <option value="sqyd">Square Yards (sq yd)</option>
                      <option value="sqkm">Square Kilometers (sq km)</option>
                    </select>
                  </div>
                </div>

                {/* Output Section */}
                <div className="space-y-4">
                  <h4 className="text-lime-400 font-semibold border-b border-gray-700 pb-2">Convert To</h4>
                  <div>
                    <label className="block text-sm text-stone-400 mb-1">To Unit</label>
                    <select
                      value={areaData.toUnit}
                      onChange={(e) => handleAreaInputChange('toUnit', e.target.value)}
                      className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-lime-500 focus:outline-none"
                    >
                      <option value="sqft">Square Feet (sq ft)</option>
                      <option value="sqm">Square Meters (sq m)</option>
                      <option value="acres">Acres</option>
                      <option value="hectares">Hectares</option>
                      <option value="sqyd">Square Yards (sq yd)</option>
                      <option value="sqkm">Square Kilometers (sq km)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-stone-400 mb-1">Result</label>
                    <div className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white">
                      {areaData.inputValue ? areaResult.toFixed(4) : '0.0000'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Conversion Buttons */}
              <div className="mt-6">
                <h4 className="text-lime-400 font-semibold border-b border-gray-700 pb-2 mb-3">Quick Conversions</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {[
                    { label: '1 Acre', from: 'acres', to: 'sqft', value: 1 },
                    { label: '1 Hectare', from: 'hectares', to: 'acres', value: 1 },
                    { label: '1000 sq ft', from: 'sqft', to: 'sqm', value: 1000 },
                    { label: '1 sq km', from: 'sqkm', to: 'acres', value: 1 },
                    { label: '1 sq yd', from: 'sqyd', to: 'sqft', value: 1 },
                    { label: '100 sq m', from: 'sqm', to: 'sqft', value: 100 }
                  ].map((conversion, index) => {
                    const quickResult = (() => {
                      let sqm = 0;
                      switch (conversion.from) {
                        case 'sqft': sqm = conversion.value * 0.092903; break;
                        case 'sqm': sqm = conversion.value; break;
                        case 'acres': sqm = conversion.value * 4046.86; break;
                        case 'hectares': sqm = conversion.value * 10000; break;
                        case 'sqyd': sqm = conversion.value * 0.836127; break;
                        case 'sqkm': sqm = conversion.value * 1000000; break;
                        default: sqm = conversion.value; break;
                      }
                      switch (conversion.to) {
                        case 'sqft': return sqm * 10.7639;
                        case 'sqm': return sqm;
                        case 'acres': return sqm / 4046.86;
                        case 'hectares': return sqm / 10000;
                        case 'sqyd': return sqm * 1.19599;
                        case 'sqkm': return sqm / 1000000;
                        default: return sqm;
                      }
                    })();
                    
                    return (
                      <button
                        key={index}
                        onClick={() => {
                          setAreaData({
                            inputValue: conversion.value.toString(),
                            fromUnit: conversion.from,
                            toUnit: conversion.to
                          });
                        }}
                        className="p-2 bg-slate-800 hover:bg-slate-700 rounded text-xs text-stone-300 transition-colors"
                      >
                        <div className="font-semibold">{conversion.label}</div>
                        <div className="text-lime-400">{(quickResult || 0).toFixed(2)}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
