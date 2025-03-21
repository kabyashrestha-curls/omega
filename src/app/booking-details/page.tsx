"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const BookingDetails = () => {
  const router = useRouter();
  const [personalDetails, setPersonalDetails] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [paymentOption, setPaymentOption] = useState('creditCard');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPersonalDetails({ ...personalDetails, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentOption(e.target.value);
  };

  const handleSubmit = () => {
    // Here you can handle form submission and payment processing
    console.log('Booking details:', personalDetails);
    console.log('Payment option:', paymentOption);

    // Redirect to a confirmation page or show a success message
    router.push('/confirmation');
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Booking Details</h1>
      
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Personal Details</h2>
        <div className="w-full max-w-md mx-auto p-4 bg-gray-800 rounded-md shadow-lg">
          <label className="block text-gray-400 mb-2">Name</label>
          <input
            type="text"
            name="name"
            className="p-3 rounded-md border border-gray-600 bg-gray-700 text-white w-full mb-4"
            value={personalDetails.name}
            onChange={handleChange}
          />
          <label className="block text-gray-400 mb-2">Email</label>
          <input
            type="email"
            name="email"
            className="p-3 rounded-md border border-gray-600 bg-gray-700 text-white w-full mb-4"
            value={personalDetails.email}
            onChange={handleChange}
          />
          <label className="block text-gray-400 mb-2">Phone</label>
          <input
            type="text"
            name="phone"
            className="p-3 rounded-md border border-gray-600 bg-gray-700 text-white w-full mb-4"
            value={personalDetails.phone}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Payment Options</h2>
        <div className="w-full max-w-md mx-auto p-4 bg-gray-800 rounded-md shadow-lg">
          <div className="flex items-center mb-4">
            <input
              type="radio"
              id="creditCard"
              name="paymentOption"
              value="creditCard"
              className="form-radio h-5 w-5 text-emerald-700"
              checked={paymentOption === 'creditCard'}
              onChange={handlePaymentChange}
            />
            <label htmlFor="creditCard" className="ml-2 text-gray-400">Credit Card</label>
          </div>
          <div className="flex items-center mb-4">
            <input
              type="radio"
              id="paypal"
              name="paymentOption"
              value="paypal"
              className="form-radio h-5 w-5 text-emerald-700"
              checked={paymentOption === 'paypal'}
              onChange={handlePaymentChange}
            />
            <label htmlFor="paypal" className="ml-2 text-gray-400">PayPal</label>
          </div>
          <div className="flex items-center mb-4">
            <input
              type="radio"
              id="bankTransfer"
              name="paymentOption"
              value="bankTransfer"
              className="form-radio h-5 w-5 text-emerald-700"
              checked={paymentOption === 'bankTransfer'}
              onChange={handlePaymentChange}
            />
            <label htmlFor="bankTransfer" className="ml-2 text-gray-400">Bank Transfer</label>
          </div>
        </div>
      </div>

      <div className="w-full flex justify-end">
        <button
          onClick={handleSubmit}
          className="bg-emerald-700 text-white py-2 px-4 rounded hover:bg-emerald-800 transition duration-300 ease-in-out"
        >
          Complete Booking
        </button>
      </div>
    </div>
  );
};

export default BookingDetails;
