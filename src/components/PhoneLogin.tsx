'use client';
import { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function PhoneLogin() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [email, setEmail] = useState('');

  const requestOtp = async () => {
    console.log("🔵 Function requestOtp() called");
  
    if (!phone || phone.length < 10) {
      console.log("🔴 Invalid phone number:", phone);
      toast.error("Please enter a valid phone number");
      return;
    }
  
    console.log("🟢 Sending OTP request for:", phone);
  
    try {
      const res = await fetch('https://omegarealhomes.com/api/send-otp', { // Use full API URL
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
  
      console.log("🟡 Raw response:", res);
  
      const data = await res.json();
      console.log("🟣 API Response:", data);
  
      if (res.ok && data.success) {
        setIsOtpSent(true);
        toast.success('OTP sent successfully!');
      } else {
        console.log("🔴 API Error:", data.error);
        toast.error(data.error || 'Failed to send OTP');
      }
    } catch (error) {
      console.error("🔴 Error sending OTP:", error);
      toast.error("Something went wrong. Please try again later.");
    }
  };
  
  
  

  const verifyOtp = async () => {
    if (!otp) {
      toast.error('Please enter the OTP');
      return;
    }

    try {
      const res = await fetch('/api/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, otp }),
      });

      const data = await res.json();

      if (res.ok) {
        setEmail(data.email);
        localStorage.setItem('token', data.token);
        toast.success(`Logged in successfully`);
      } else {
        toast.error(data.error || 'Invalid OTP');
      }
    } catch (error) {
      console.error('Error verifying OTP:', error);
      toast.error('Something went wrong. Please try again later.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="max-w-md w-full bg-gray-800 p-6 rounded-lg shadow-lg">
        <h2 className="text-center text-xl font-bold text-white mb-4">Login with Phone</h2>

        {!isOtpSent ? (
          <>
            <input
              type="tel"
              placeholder="Enter your phone number"
              className="w-full px-4 py-2 rounded border bg-gray-700 text-white"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <button
              onClick={requestOtp}
              className="w-full mt-4 px-4 py-2 bg-blue-600 text-slate-200 rounded"
            >
              Send OTP
            </button>
          </>
        ) : (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              className="w-full px-4 py-2 rounded border bg-gray-700 text-slate-200"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button
              onClick={verifyOtp}
              className="w-full mt-4 px-4 py-2 bg-green-600 text-white rounded"
            >
              Verify OTP
            </button>
          </>
        )}

        {email && <p className="text-white text-center mt-4">Logged in as {email || 'No Email'}</p>}

        <ToastContainer />
      </div>
    </div>
  );
}
