"use client";
import React, { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { useRouter, useParams } from 'next/navigation';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const EditBooking: React.FC = () => {
  const [booking, setBooking] = useState<any>(null);
  const [listing, setListing] = useState<any>(null);
  const [groupSize, setGroupSize] = useState<number>(1);
  const [numberOfPorters, setNumberOfPorters] = useState<number>(0);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const params = useParams();
  const router = useRouter();

  useEffect(() => {
    const fetchBooking = async () => {
      const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
      const token = localStorage.getItem('token');

      if (!token) {
        router.push('/login');
        return;
      }

      try {
        const response = await fetch(`/api/get-booking/${id}`, {
          method: 'GET',
          headers: { 'Authorization': `Bearer ${token}` },
        });

        if (!response.ok) throw new Error('Failed to fetch booking');

        const data = await response.json();
        setBooking(data);
        setGroupSize(data.group_size);
        setStartDate(new Date(data.start_date));
        setTotalPrice(parseFloat(data.total_price));
        setNumberOfPorters(data.porters_count);
        
        const end = new Date(data.end_date);
        setEndDate(end);
      } catch (error) {
        console.error("Error fetching booking:", error);
      }
    };

    fetchBooking();
  }, [params]);

  useEffect(() => {
    const fetchListing = async () => {
      const slug = booking ? booking.listing_slug : '';
      if (!slug) return;

      try {
        const response = await fetch(`/api/get-listing-by-slug/${slug}`);

        if (!response.ok) throw new Error('Failed to fetch listing');

        const data = await response.json();
        setListing(data);
      } catch (error) {
        console.error("Error fetching listing:", error);
      }
    };

    fetchListing();
  }, [booking]);

  useEffect(() => {
    if (startDate && booking) {
      const existingEndDate = new Date(booking.end_date);
      const duration = Math.ceil((existingEndDate.getTime() - new Date(booking.start_date).getTime()) / (1000 * 3600 * 24));

      const calculatedEndDate = new Date(startDate);
      calculatedEndDate.setDate(calculatedEndDate.getDate() + duration);
      setEndDate(calculatedEndDate);
    }
  }, [startDate, booking]);

  useEffect(() => {
    if (startDate && endDate && groupSize >= 1 && listing) {
      const durationInDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24));
      const basePrice = parseFloat(listing.price);
      const porterDailyWage = 2500;
      const guideDiscountRate = 5000;
      
      let guideDiscount = 0;
      if (groupSize > 1) {
        guideDiscount = durationInDays * guideDiscountRate * (groupSize - 1);
      }

      let newTotalPrice = (basePrice * groupSize) - guideDiscount;

      if (numberOfPorters > 0) {
        newTotalPrice += numberOfPorters * porterDailyWage * durationInDays;
      }

      setTotalPrice(newTotalPrice);
    }
  }, [startDate, endDate, groupSize, numberOfPorters, booking, listing]);

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsUpdating(true);
    const token = localStorage.getItem('token');
  
    try {
      const response = await fetch(`/api/update-booking/${booking.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          group_size: groupSize,
          start_date: startDate?.toISOString(),
          end_date: endDate?.toISOString(),
          total_price: totalPrice.toFixed(2),
          porters_count: numberOfPorters,
        }),
      });
  
      if (!response.ok) throw new Error('Failed to update booking');
      toast.success('Booking updated successfully!');
      const result = await response.json();
      console.log(result.message);
    } catch (error) {
      toast.error('Error updating booking');
      console.error("Error updating booking:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleClose = () => {
    router.push('/dashboard/bookings');
  };

  if (!booking || !listing) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
      </div>
    );
  }

  const formatDate = (date: Date | null) => {
    return date ? date.toLocaleDateString('en-GB') : '';
  };

  // Calculate duration in days
  const calculateDuration = () => {
    if (!startDate || !endDate) return 0;
    const duration = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24));
    return duration;
  };

  return (
    <div className="container mx-auto px-4 py-4 bg-white shadow-md rounded-lg">
      <div className="relative">
        <button
          className="absolute right-2 text-gray-500 hover:text-red-600 hover:scale-125 transition-all duration-200 text-3xl"
          onClick={handleClose}
        >
          ✕
        </button>
      </div>
      <ToastContainer />

      <div className="flex justify-between mb-4">
        <div>
          <h2 className="text-2xl font-semibold">{listing.title}</h2>
          <p className="text-sm text-gray-500">Booking ID: {booking.id}</p>
          <p className="text-sm text-gray-500">
            Duration: {calculateDuration()} {calculateDuration() === 1 ? 'day' : 'days'}<br />
            Price per Person: NPR {listing.price}
          </p>
        </div>
        <img 
          src={listing.image_urls[0]} 
          alt={listing.title} 
          className="w-72 h-32 mr-16 rounded-lg object-cover" 
        />
      </div>
      <form className="grid grid-cols-2 gap-6" onSubmit={handleUpdate}>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="groupSize">Group Size</label>
          <input
            id="groupSize"
            type="number"
            min="1"
            value={groupSize}
            onChange={(e) => setGroupSize(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="numberOfPorters">Number of Porters</label>
          <input
            id="numberOfPorters"
            type="number"
            value={numberOfPorters}
            onChange={(e) => setNumberOfPorters(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="startDate">Start Date</label>
          <DatePicker
            selected={startDate}
            onChange={(date) => date && setStartDate(new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())))}
            dateFormat="dd/MM/yyyy"
            className="w-full px-3 py-2 border rounded-lg focus:outline-none"
            required
          />
        </div>
        {endDate && (
          <div>
            <label className="block text-sm font-medium mb-1">End Date</label>
            <input
              type="text"
              value={formatDate(endDate)}
              readOnly
              className="w-full px-3 py-2 border rounded-lg bg-gray-100 focus:outline-none"
            />
          </div>
        )}
        <div className="col-span-2">
          <p className="text-lg font-semibold">Total Price: NPR {totalPrice.toFixed(2)}</p>
        </div>
        <div className="col-span-2">
          <button
            type="submit"
            className={`w-full py-2 text-white font-semibold rounded-lg transition duration-300 ${isUpdating ? 'bg-gray-400' : 'bg-blue-500 hover:bg-blue-600'}`}
            disabled={isUpdating}
          >
            {isUpdating ? 'Updating...' : 'Update Booking'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditBooking;
