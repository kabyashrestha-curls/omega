"use client";
import React, { useState } from "react";
import { FaCalculator } from "react-icons/fa";
import ROICalculator from "./ROICalculator";

const ROICalculatorButton: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <button
        onClick={openModal}
        className="text-[10px] font-semibold uppercase tracking-wider hover:text-lime-400 transition-all duration-300"
      >
        ROI Calculator
      </button>
      
      <ROICalculator isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
};

export default ROICalculatorButton;
