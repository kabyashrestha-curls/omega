"use client";

import { useSearchParams, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';

interface Flight {
  id: number;
  airline: string;
  origin: string;
  destination: string;
  departureTime: string;
  landingTime: string;
  price: string;
  flightNumber: string;
  duration: string;
  stops: number;
}

const FlightBookingContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [flights, setFlights] = useState<Flight[]>([]);
  const [criteria, setCriteria] = useState({
    departureLocation: '',
    destinationLocation: '',
    date: '',
    returnDate: '',
    adults: 0,
    children: 0,
    isRoundTrip: false,
  });

  useEffect(() => {
    if (searchParams) {
      const searchCriteriaParam = searchParams.get('searchCriteria');
      const filteredFlightsParam = searchParams.get('filteredFlights');
      
      if (searchCriteriaParam && filteredFlightsParam) {
        try {
          const searchCriteria = JSON.parse(decodeURIComponent(searchCriteriaParam));
          const filteredFlights = JSON.parse(decodeURIComponent(filteredFlightsParam));
          
          setCriteria(searchCriteria);
          setFlights(filteredFlights);
        } catch (error) {
          console.error('Error parsing search parameters:', error);
        }
      }
    }
  }, [searchParams]);

  const handleSearch = () => {
    const query = new URLSearchParams({
      searchCriteria: JSON.stringify(criteria),
      filteredFlights: JSON.stringify(flights),
    }).toString();
    router.push(`/flight-booking?${query}`);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Flight Booking</h1>
      
      {/* Search Modification Form */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Modify Your Search</h2>
        <div className="w-full max-w-6xl mx-auto p-4 bg-gray-800 rounded-md shadow-lg flex flex-wrap gap-4">
          <div className="flex-1 min-w-[150px]">
            <label className="block text-gray-400 mb-1">Departure</label>
            <input
              type="text"
              placeholder="Departure"
              className="p-3 rounded-md border border-gray-600 bg-gray-700 text-white placeholder-gray-400 w-full"
              value={criteria.departureLocation}
              onChange={(e) => setCriteria({ ...criteria, departureLocation: e.target.value })}
            />
          </div>
          <div className="flex-1 min-w-[150px]">
            <label className="block text-gray-400 mb-1">Destination</label>
            <input
              type="text"
              placeholder="Destination"
              className="p-3 rounded-md border border-gray-600 bg-gray-700 text-white placeholder-gray-400 w-full"
              value={criteria.destinationLocation}
              onChange={(e) => setCriteria({ ...criteria, destinationLocation: e.target.value })}
            />
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-gray-400 mb-1">Departure Date</label>
            <input
              type="date"
              className="p-3 rounded-md border border-gray-600 bg-gray-700 text-white placeholder-gray-400 w-full"
              value={criteria.date}
              onChange={(e) => setCriteria({ ...criteria, date: e.target.value })}
            />
          </div>
          {criteria.isRoundTrip && (
            <div className="flex-1 min-w-[200px]">
              <label className="block text-gray-400 mb-1">Return Date</label>
              <input
                type="date"
                className="p-3 rounded-md border border-gray-600 bg-gray-700 text-white placeholder-gray-400 w-full"
                value={criteria.returnDate}
                onChange={(e) => setCriteria({ ...criteria, returnDate: e.target.value })}
              />
            </div>
          )}
          <div className="flex-1 min-w-[80px] max-w-[80px]">
            <label className="block text-gray-400 mb-1">Adults</label>
            <input
              type="number"
              placeholder="Adults"
              className="p-3 rounded-md border border-gray-600 bg-gray-700 text-white placeholder-gray-400 w-full text-center"
              value={criteria.adults}
              onChange={(e) => setCriteria({ ...criteria, adults: parseInt(e.target.value, 10) })}
            />
          </div>
          <div className="flex-1 min-w-[80px] max-w-[80px]">
            <label className="block text-gray-400 mb-1">Children</label>
            <input
              type="number"
              placeholder="Children"
              className="p-3 rounded-md border border-gray-600 bg-gray-700 text-white placeholder-gray-400 w-full text-center"
              value={criteria.children}
              onChange={(e) => setCriteria({ ...criteria, children: parseInt(e.target.value, 10) })}
            />
          </div>
          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <input
              type="checkbox"
              className="form-checkbox h-5 w-5 text-emerald-700"
              checked={criteria.isRoundTrip}
              onChange={(e) => setCriteria({ ...criteria, isRoundTrip: e.target.checked })}
            />
            <label className="text-gray-400">Round Trip</label>
          </div>
          <div className="w-full flex justify-end mt-4">
            <button
              onClick={handleSearch}
              className="bg-emerald-700 text-white py-2 px-4 rounded hover:bg-emerald-800 transition duration-300 ease-in-out"
            >
              Search Flights
            </button>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-4">Available Flights</h2>
      <div className="w-full max-w-6xl mx-auto">
        {flights.length > 0 ? (
          flights.map((flight) => (
            <div key={flight.id} className="bg-gray-800 text-white p-4 rounded-md shadow-md mb-4 flex items-start">
              <div className="flex flex-col flex-1 pr-4">
                <div className="flex gap-4 mb-2">
                  <p className="flex-1">Flight Number: <strong>{flight.flightNumber}</strong></p>
                  <p className="flex-1">From: {flight.origin} to {flight.destination}</p>
                </div>
                <div className="flex gap-4 mb-2">
                  <p className="flex-1">Departure: <strong>{flight.departureTime}</strong></p>
                  <p className="flex-1">Arrival: <strong>{flight.landingTime}</strong></p>
                </div>
                <div className="flex gap-4 mb-2">
                  <p className="flex-1">Duration: <strong>{flight.duration}</strong></p>
                  <p className="flex-1">Stops: <strong>{flight.stops}</strong></p>
                </div>
                <div className="flex gap-4 mb-2">
                  <p className="flex-1">Price: <strong className="text-emerald-300">{flight.price}</strong></p>
                </div>
              </div>
              <button
                onClick={() => router.push(`/booking-details`)}
                className="bg-emerald-700 text-white py-2 px-4 rounded hover:bg-emerald-800 transition duration-300 ease-in-out"
              >
                Book Now
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-300">No flights found.</p>
        )}
      </div>
    </div>
  );
};

export default FlightBookingContent;
