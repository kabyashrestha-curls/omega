"use client";

import React from "react";
import { FaCog, FaUsers, FaGlobeAmericas } from "react-icons/fa";

const LepcCTA: React.FC = () => {
  return (
    <section className="bg-emerald-600 text-slate-50 text-center py-6 px-3 shadow-lg">
      <h2 className="text-xl font-bold mb-3">There is always room for growth</h2>
      <p className="text-sm mb-3">
        At <span className="font-semibold">LEPC</span>, we help customers unlock their full potential and expand their reach.
      </p>
      
      <div className="flex justify-center space-x-6 mt-4">
        <div className="flex flex-col items-center">
          <FaCog className="h-8 w-8 text-white mb-2" />
          <span className="text-sm">Innovation</span>
        </div>
        <div className="flex flex-col items-center">
          <FaUsers className="h-8 w-8 text-white mb-2" />
          <span className="text-sm">Community</span>
        </div>
        <div className="flex flex-col items-center">
          <FaGlobeAmericas className="h-8 w-8 text-white mb-2" />
          <span className="text-sm">Global Reach</span>
        </div>
      </div>
    </section>
  );
};

export default LepcCTA;
