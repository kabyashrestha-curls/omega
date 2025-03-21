import React from 'react';
import Link from 'next/link';

const ServiceItem = ({ href = "", imageSrc = "", serviceName = "" }) => {
  return (
    <div className="bg-slate-500 p-4 flex items-center hover:bg-slate-400 transition duration-300 ease-in-out border border-slate-300 rounded-lg shadow-sm transform hover:scale-105">
      <Link href={href}>
        <div className="flex items-center">
          <img src={imageSrc} className="w-24 h-auto md:w-32 md:h-auto mr-4 rounded-md transition duration-300 ease-in-out transform hover:scale-105" alt="Service Icon" />
          <span className="text-gray-800 font-medium">{serviceName}</span>
        </div>
      </Link>
    </div>
  );
};

const WeOffer = () => {
  return (
    <div className="bg-slate-700 py-10">
      <div className="container mx-auto">
        <h2 className="text-center text-3xl font-bold text-sky-500 mb-8">Our Services</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Service 1 */}
          <ServiceItem href="/our-services/geological-survey" imageSrc="/survey.jpg" serviceName="Geological Survey" />
          {/* Service 2 */}
          <ServiceItem href="/our-services/project-design" imageSrc="/design.jpg" serviceName="Project Design" />
          {/* Service 3 */}
          <ServiceItem href="/our-services/project-construction" imageSrc="/construction.jpg" serviceName="Project Construction" />
          {/* Service 4 */}
          <ServiceItem href="/our-services/training" imageSrc="/training.jpg" serviceName="Training" />
        
        </div>
      </div>
    </div>
  );
};

export default WeOffer;