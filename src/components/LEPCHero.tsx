"use client";

import Image from "next/image";
import HeroNews from "@/components/HeroNews"; // Import HeroNews component
import ProductAndServices from "./ProductAndServices";

const LEPCHero = () => {
  return (
    <div className="flex p-8 space-x-8 bg-slate-50">
      {/* Left Image */}
      <div className="flex-1 relative h-96">
        <Image
          src="/uploads/default-project-image.jpg"
          alt="Left Image"
          layout="fill"
          objectFit="cover"
          className="rounded-lg"
        />
      </div>

      {/* Vertical Bold LEPC Text */}
      <div className="flex flex-col items-center justify-center w-24 h-96">
        <div className="text-6xl font-extrabold text-blue-800 transform rotate-90">
          LEPC
        </div>
      </div>

      {/* Right Image */}
      <div className="flex-1 relative h-96">
        <Image
          src="/uploads/default-project-image.jpg"
          alt="Right Image"
          layout="fill"
          objectFit="cover"
          className="rounded-lg"
        />
      </div>

      {/* Sidebar for News */}
      <div className=" ">
        <HeroNews />
      </div>
    
    </div>
  );
};

export default LEPCHero;
