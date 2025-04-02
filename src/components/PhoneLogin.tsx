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
    const res = await fetch('/api/send-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone }),
    });

    const data = await res.json();
    if (res.ok) {
      setIsOtpSent(true);
      toast.success('OTP sent successfully!');
    } else {
      toast.error(data.error || 'Failed to send OTP');
    }
  };

  const verifyOtp = async () => {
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
