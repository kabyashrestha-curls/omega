import React from 'react';
import { CalendarHeart, CheckCircleIcon, MapPinnedIcon } from "lucide-react";
import { HeartFilledIcon } from '@radix-ui/react-icons';

const WhyChooseUs = () => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-500">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-lime-400 sm:text-2xl">
          Why SDC?
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-y-12 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Column 1 */}
          <div className="flex flex-col items-center space-y-4 bg-white rounded-lg shadow-md p-6 hover:bg-gray-50 transform hover:scale-105 transition duration-300 ease-in-out">
          
          <p className="text-5xl">
          👨‍💼
            </p>
            <p className="text-lg leading-relaxed text-gray-600">
              Top notch eningeering services
            </p>
          </div>
          {/* Column 2 */}
          <div className="flex flex-col items-center space-y-4 bg-white rounded-lg shadow-md p-6 hover:bg-gray-50 transform hover:scale-105 transition duration-300 ease-in-out">
       
          <p className="text-5xl">
           👩‍💼
            </p>
            <p className="text-lg leading-relaxed text-gray-600">
              We empower youth
            </p>
          </div>
          {/* Column 3 */}
          <div className="flex flex-col items-center space-y-4 bg-white rounded-lg shadow-md p-6 hover:bg-gray-50 transform hover:scale-105 transition duration-300 ease-in-out">
          <p className="text-5xl">
          🚀
            </p>
       
            <p className="text-lg leading-relaxed text-gray-600">
              Over 10 years of expertise
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
