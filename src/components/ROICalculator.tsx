"use client";
import React, { useState } from "react";
import { FaCalculator, FaTimes, FaChartLine, FaMoneyBillWave, FaPercentage } from "react-icons/fa";

interface ROICalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

const ROICalculator: React.FC<ROICalculatorProps> = ({ isOpen, onClose }) => {
  const [purchasePrice, setPurchasePrice] = useState<number | "">("");
  const [currentValue, setCurrentValue] = useState<number | "">("");
  const [rentalIncome, setRentalIncome] = useState<number | "">("");
  const [expenses, setExpenses] = useState<number | "">("");
  const [holdingPeriod, setHoldingPeriod] = useState<number | "">("");
  const [roi, setRoi] = useState<number | null>(null);
  const [annualizedRoi, setAnnualizedRoi] = useState<number | null>(null);
  const [calculationDetails, setCalculationDetails] = useState<any>(null);

  const calculateROI = () => {
    if (purchasePrice && currentValue && rentalIncome && expenses && holdingPeriod) {
      const purchase = Number(purchasePrice);
      const current = Number(currentValue);
      const monthlyRent = Number(rentalIncome);
      const monthlyExpenses = Number(expenses);
      const years = Number(holdingPeriod);

      // Calculations
      const totalRentalIncome = monthlyRent * 12 * years;
      const totalExpenses = monthlyExpenses * 12 * years;
      const netRentalIncome = totalRentalIncome - totalExpenses;
      const capitalGain = current - purchase;
      const totalReturn = netRentalIncome + capitalGain;
      
      const roiPercentage = (totalReturn / purchase) * 100;
      const annualizedRoiPercentage = roiPercentage / years;
      
      setRoi(roiPercentage);
      setAnnualizedRoi(annualizedRoiPercentage);
      
      setCalculationDetails({
        purchase,
        current,
        totalRentalIncome,
        totalExpenses,
        netRentalIncome,
        capitalGain,
        totalReturn,
        roiPercentage,
        annualizedRoiPercentage
      });
    }
  };

  const resetCalculator = () => {
    setPurchasePrice("");
    setCurrentValue("");
    setRentalIncome("");
    setExpenses("");
    setHoldingPeriod("");
    setRoi(null);
    setAnnualizedRoi(null);
    setCalculationDetails(null);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'NPR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <FaCalculator className="text-2xl text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">ROI Calculator</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <FaTimes className="text-xl" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <FaMoneyBillWave className="text-blue-600" />
                Investment Details
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Purchase Price (NPR)
                  </label>
                  <input
                    type="number"
                    value={purchasePrice}
                    onChange={(e) => setPurchasePrice(e.target.value === "" ? "" : Number(e.target.value))}
                    placeholder="Enter purchase price"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Market Value (NPR)
                  </label>
                  <input
                    type="number"
                    value={currentValue}
                    onChange={(e) => setCurrentValue(e.target.value === "" ? "" : Number(e.target.value))}
                    placeholder="Enter current value"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Rental Income (NPR)
                  </label>
                  <input
                    type="number"
                    value={rentalIncome}
                    onChange={(e) => setRentalIncome(e.target.value === "" ? "" : Number(e.target.value))}
                    placeholder="Enter monthly rental income"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Expenses (NPR)
                  </label>
                  <input
                    type="number"
                    value={expenses}
                    onChange={(e) => setExpenses(e.target.value === "" ? "" : Number(e.target.value))}
                    placeholder="Enter monthly expenses"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Holding Period (Years)
                  </label>
                  <input
                    type="number"
                    value={holdingPeriod}
                    onChange={(e) => setHoldingPeriod(e.target.value === "" ? "" : Number(e.target.value))}
                    placeholder="Enter holding period"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={calculateROI}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
                >
                  Calculate ROI
                </button>
                <button
                  onClick={resetCalculator}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <FaChartLine className="text-green-600" />
                ROI Results
              </h3>

              {roi !== null && calculationDetails ? (
                <div className="space-y-4">
                  {/* Main ROI Results */}
                  <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-xl border border-blue-200">
                    <div className="text-center mb-4">
                      <div className="text-3xl font-bold text-blue-600 mb-2">
                        {roi.toFixed(2)}%
                      </div>
                      <div className="text-sm text-gray-600">Total ROI</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600 mb-2">
                        {annualizedRoi?.toFixed(2)}%
                      </div>
                      <div className="text-sm text-gray-600">Annualized ROI</div>
                    </div>
                  </div>

                  {/* Detailed Breakdown */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Calculation Breakdown</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Rental Income:</span>
                        <span className="font-medium">{formatCurrency(calculationDetails.totalRentalIncome)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Expenses:</span>
                        <span className="font-medium text-red-600">-{formatCurrency(calculationDetails.totalExpenses)}</span>
                      </div>
                      <div className="flex justify-between border-t pt-2">
                        <span className="text-gray-600">Net Rental Income:</span>
                        <span className="font-medium text-green-600">{formatCurrency(calculationDetails.netRentalIncome)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Capital Gain:</span>
                        <span className="font-medium text-blue-600">{formatCurrency(calculationDetails.capitalGain)}</span>
                      </div>
                      <div className="flex justify-between border-t pt-2 font-semibold">
                        <span className="text-gray-900">Total Return:</span>
                        <span className="text-green-600">{formatCurrency(calculationDetails.totalReturn)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Investment Summary */}
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Investment Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Initial Investment:</span>
                        <span className="font-medium">{formatCurrency(calculationDetails.purchase)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Current Value:</span>
                        <span className="font-medium">{formatCurrency(calculationDetails.current)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Holding Period:</span>
                        <span className="font-medium">{holdingPeriod} years</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-gray-50 p-8 rounded-xl text-center">
                  <FaPercentage className="text-4xl text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Fill in the investment details and click "Calculate ROI" to see your results</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ROICalculator;
