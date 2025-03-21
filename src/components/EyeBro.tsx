"use client";

import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

const Eyebrow = () => {
  return (
    <div className="bg-gray-900 text-white text-xs sm:text-sm py-2 px-4 pr-10 pl-10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
        <div className="flex items-center space-x-2">
          <FiPhone />
          <span>+977 9851219883</span>
        </div>
        <div className="flex items-center space-x-2">
          <FiMail />
          <span>info@omegarealhomes.com</span>
        </div>
        <div className="flex items-center space-x-2">
          <FiMapPin />
          <span>Kathmandu, Nepal</span>
        </div>
      </div>
    </div>
  );
};

export default Eyebrow;
