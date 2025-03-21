"use client"
import { useEffect, useState } from 'react';

const DXExpeditionPage = () => {
  const [timeLeft, setTimeLeft] = useState<string>('');

  useEffect(() => {
    const targetDate = new Date('2025-02-16T00:00:00'); // Set target date for the expedition
    const interval = setInterval(() => {
      const now = new Date();
      const timeDifference = targetDate.getTime() - now.getTime();
      
      if (timeDifference <= 0) {
        clearInterval(interval);
        setTimeLeft('The DX Expedition has started!');
        return;
      }

      const days = Math.floor(timeDifference / (1000 * 3600 * 24));
      const hours = Math.floor((timeDifference % (1000 * 3600 * 24)) / (1000 * 3600));
      const minutes = Math.floor((timeDifference % (1000 * 3600)) / (1000 * 60));
      const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);
      
      setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center p-10 bg-gray-100 rounded-lg shadow-md">
      <h1 className="font-bold text-3xl text-gray-800">FP/F4HEC DX Expedition to St. Pierre Island</h1>
      
      <div className="my-6">
        <img 
          src="/uploads/waving-colorful-french-flag.jpg" 
          alt="France Flag" 
          className="max-w-xs w-full mx-auto rounded-lg"
        />
      </div>
      
      <p className="text-lg font-bold text-gray-700">
        Active on 11m CB Band from <span className="text-red-600">February 16–25, 2025</span>
      </p>
      
      <h2 className="font-bold text-2xl text-blue-600 mt-6">Countdown to Expedition Start:</h2>
      
      <p className="text-xl font-bold text-gray-800">{timeLeft}</p>
    </div>
  );
};

export default DXExpeditionPage;
