// pages/tour-details.tsx
"use client"
import  { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { FaMapMarkerAlt, FaClock, FaDollarSign, FaHiking, FaConciergeBell, FaQuestionCircle } from 'react-icons/fa';

const TourDetails: React.FC = () => {
  const [startDate, setStartDate] = useState('');
  const [groupSize, setGroupSize] = useState(1);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [includeShuttle, setIncludeShuttle] = useState(false);
  const [expandedDay, setExpandedDay] = useState<number | null>(null);


  const router = useRouter();

const handleBooking = () => {
  router.push('/booking-details');
};

  const tourPrice = 1500; // Static tour price
  const shuttlePrice = 100; // Additional price for airport shuttle

  const calculateTotalPrice = () => {
    const basePrice = tourPrice * groupSize;
    const childrenDiscount = (children * tourPrice) * 0.5; // 50% discount for children
    const shuttleCost = includeShuttle ? shuttlePrice : 0;

    return basePrice - childrenDiscount + shuttleCost;
  };

  const toggleDayDescription = (dayIndex: number) => {
    setExpandedDay(expandedDay === dayIndex ? null : dayIndex);
  };

  return (
    <div className="bg-slate-700 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row">
        {/* Main Content Area */}
        <div className="lg:w-2/3 bg-slate-100 shadow-lg rounded-lg p-6 mb-8 lg:mb-0 lg:mr-8">
          {/* Tour Image Gallery */}
          <div className="mb-8">
            <img src="/uploads/everest-hero.jpeg" alt="Tour Main Image" className="w-full h-80 object-cover rounded-lg" />
            <div className="flex mt-4 space-x-2">
              <img src="/uploads/kanchenjunga.jpeg" alt="Tour Image 1" className="w-1/4 h-24 object-cover rounded-lg" />
              <img src="/uploads/annapurna.jpeg" alt="Tour Image 2" className="w-1/4 h-24 object-cover rounded-lg" />
              <img src="/uploads/pokhara.jpg" alt="Tour Image 3" className="w-1/4 h-24 object-cover rounded-lg" />
              <img src="/uploads/tsomgo.jpg" alt="Tour Image 4" className="w-1/4 h-24 object-cover rounded-lg" />
            </div>
          </div>

          {/* Tour Content Area */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Everest Basecamp Trek</h1>
            <div className="flex flex-wrap items-center text-gray-700 mb-4">
              <div className="flex items-center mr-4 mb-2">
                <FaClock className="mr-2 text-emerald-700" />
                <span>12 nights 13 days</span>
              </div>
              <div className="flex items-center mr-4 mb-2">
                <FaMapMarkerAlt className="mr-2 text-emerald-700" />
                <span>Starting Point: Kathmandu</span>
              </div>
              <div className="flex items-center mr-4 mb-2">
                <FaMapMarkerAlt className="mr-2 text-emerald-700" />
                <span>Ending Point: Kathmandu</span>
              </div>
              <div className="flex items-center mb-2">
                <FaDollarSign className="mr-2 text-emerald-700" />
                <span>$1500</span>
              </div>
            </div>
            <p className="text-gray-700 mb-8">
              Embark on an unforgettable journey to the base of the world's highest peak. This trek offers a unique blend of cultural exploration and adventure.
            </p>

            {/* Itinerary */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><FaHiking className="mr-2" />Itinerary</h2>
              <ul className="list-none space-y-4">
                {[
                  { day: 1, title: "Arrival in Kathmandu", altitude: "1,400m", description: "Arrive in Kathmandu and transfer to your hotel. Welcome dinner in the evening." },
                  { day: 2, title: "Flight to Lukla, Trek to Phakding", altitude: "2,610m", description: "Early morning flight to Lukla and start the trek to Phakding. Overnight stay at Phakding." },
                  { day: 3, title: "Trek to Namche Bazaar", altitude: "3,440m", description: "Trek through beautiful forests and cross several suspension bridges. Arrive in Namche Bazaar." },
                  // Add more itinerary items as needed
                ].map((item, index) => (
                  <li key={index} className="bg-white shadow-md rounded-md p-4 cursor-pointer" onClick={() => toggleDayDescription(index)}>
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-lg font-semibold">{`Day ${item.day}: ${item.title}`}</h3>
                        <p className="text-sm text-gray-600">Altitude: {item.altitude}</p>
                      </div>
                      <FaQuestionCircle className={`text-emerald-700 ${expandedDay === index ? 'transform rotate-180' : ''}`} />
                    </div>
                    {expandedDay === index && <p className="mt-2 text-gray-700">{item.description}</p>}
                  </li>
                ))}
              </ul>
            </div>

            {/* Package Includes/Excludes */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><FaConciergeBell className="mr-2" />Package Includes</h2>
              <ul className="list-disc list-inside text-gray-700 mb-4">
                <li>Accommodation</li>
                <li>Meals</li>
                <li>Guide and porter services</li>
                {/* Add more package includes items */}
              </ul>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><FaConciergeBell className="mr-2" />Package Excludes</h2>
              <ul className="list-disc list-inside text-gray-700">
                <li>International flights</li>
                <li>Travel insurance</li>
                <li>Personal expenses</li>
                {/* Add more package excludes items */}
              </ul>
            </div>

            {/* FAQs */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center"><FaQuestionCircle className="mr-2" />Frequently Asked Questions</h2>
              <div className="text-gray-700 space-y-4">
                <div>
                  <h3 className="font-semibold">Q1: What is the best time to trek to Everest Basecamp?</h3>
                  <p>A1: The best time is from March to May and from September to November.</p>
                </div>
                <div>
                  <h3 className="font-semibold">Q2: What should I pack for the trek?</h3>
                  <p>A2: Essential items include warm clothing, trekking boots, and personal toiletries.</p>
                </div>
                {/* Add more FAQs */}
              </div>
            </div>
          </div>

          {/* Related Tours */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Related Tours</h2>
            <div className="flex space-x-4">
              <div className="w-1/3">
                <img src="/uploads/chitwan.jpg" alt="Related Tour 1" className="w-full h-40 object-cover rounded-lg" />
                <h3 className="text-lg font-semibold text-gray-800 mt-2">Chitwan Jungle Safari</h3>
              </div>
              <div className="w-1/3">
                <img src="/uploads/gosainkunda.jpg" alt="Related Tour 2" className="w-full h-40 object-cover rounded-lg" />
                <h3 className="text-lg font-semibold text-gray-800 mt-2">Gosainkunda Lake Trek</h3>
              </div>
              <div className="w-1/3">
                <img src="/uploads/kanchenjunga.jpeg" alt="Related Tour 3" className="w-full h-40 object-cover rounded-lg" />
                <h3 className="text-lg font-semibold text-gray-800 mt-2">Kanchenjunga Trek</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:w-1/3 bg-gray-100 shadow-lg rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Book This Tour</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Start Date:</label>
            <input
              type="date"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-emerald-500"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Group Size:</label>
            <input
              type="number"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-emerald-500"
              value={groupSize}
              min={1}
              onChange={(e) => setGroupSize(Number(e.target.value))}
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Adults:</label>
            <input
              type="number"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-emerald-500"
              value={adults}
              min={1}
              onChange={(e) => setAdults(Number(e.target.value))}
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Children:</label>
            <input
              type="number"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-emerald-500"
              value={children}
              min={0}
              onChange={(e) => setChildren(Number(e.target.value))}
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Include Airport Shuttle:</label>
            <input
              type="checkbox"
              className="mr-2"
              checked={includeShuttle}
              onChange={(e) => setIncludeShuttle(e.target.checked)}
            />
            <span>Yes, include shuttle service (+ $100)</span>
          </div>
          <div className="mb-8">
            <p className="text-xl font-semibold text-gray-900">Total Price: ${calculateTotalPrice()}</p>
          </div>
          <button 
    onClick={handleBooking} 
    className="w-full bg-emerald-700 text-white py-2 rounded-md hover:bg-emerald-800"
  >
    Book Now
  </button>
          
          {/* Popular Tours */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Popular Tours</h2>
            <div className="space-y-4">
              <div className="flex items-center">
                <img src="/uploads/Lumbini.jpg" alt="Popular Tour 1" className="w-16 h-16 object-cover rounded-md mr-4" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Lumbini Tour</h3>
                  <p className="text-sm text-gray-600">An unforgettable tour to the birth place of lord Buddha.</p>
                </div>
              </div>
              <div className="flex items-center">
                <img src="/uploads/dolpa.jpeg" alt="Popular Tour 2" className="w-16 h-16 object-cover rounded-md mr-4" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Upper Dolpa Trek</h3>
                  <p className="text-sm text-gray-600">Explore the beautiful Dolpa and its rich culture.</p>
                </div>
              </div>
              <div className="flex items-center">
                <img src="/uploads/annapurna.jpeg" alt="Popular Tour 3" className="w-16 h-16 object-cover rounded-md mr-4" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Annapurna Circuit</h3>
                  <p className="text-sm text-gray-600">Experience the diverse landscapes of the Annapurna region.</p>
                </div>
              </div>
              {/* Add more popular tours as needed */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetails;
