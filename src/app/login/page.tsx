"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, AuthContextProps } from '@/context/AuthContext';
import { toast, ToastContainer } from 'react-toastify';
import { FiPhone, FiMail } from 'react-icons/fi';
import { FaGoogle } from 'react-icons/fa';
import 'react-toastify/dist/ReactToastify.css';

export default function Login() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [useEmailLogin, setUseEmailLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false); // Added state for registration
  const router = useRouter();
  const { login }: AuthContextProps = useAuth();

  const handleSendOtp = async () => {
   
    if (!phone) {
     
      return toast.error("Enter your phone number");
    }
  
   
    setIsSubmitting(true);
  
    try {
      const res = await fetch("/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });
  
     
  
      const data = await res.json();
     
  
      if (res.ok && data.success) {
        toast.success("OTP sent successfully");
      } else {
       
        toast.error(data.error || "Failed to send OTP");
      }
    } catch (error) {
    
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  

  const handleVerifyOtp = async () => {
    if (!otp) return toast.error('Enter OTP');
    setIsSubmitting(true);
    // Verify OTP API call
    setTimeout(() => {
      setIsSubmitting(false);
      login('mock_token');
      router.push('/dashboard');
    }, 1000);
  };

  const handleEmailLogin = async () => {
    if (!email || !password) return toast.error('Please enter your email and password');
    setIsSubmitting(true);
    // Email login API call
    setTimeout(() => {
      setIsSubmitting(false);
      login('mock_token');
      router.push('/dashboard');
    }, 1000);
  };

  const handleEmailRegister = async () => {
    if (!email || !password) return toast.error('Please enter a valid email and password');
    setIsSubmitting(true);
    // Email registration API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('Registration successful, please login');
      setUseEmailLogin(true); // Switch to email login after registration
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-800 via-gray-900 to-black p-6">
      <div className="max-w-md w-full bg-transparent p-8 rounded-lg shadow-xl space-y-6 backdrop-blur-md border border-white/10">
        <h2 className="text-center text-xl font-bold text-slate-200">Welcome to Omega Real Estate</h2>

        {!useEmailLogin ? (
          <div className="space-y-4">
            <div className="flex items-center border border-white/20 rounded-lg px-3 py-2 bg-white/10 backdrop-blur-sm">
              <FiPhone className="text-white mr-2" />
              <input
                type="text"
                placeholder="Enter your phone number"
                className="w-full bg-transparent text-white outline-none placeholder-white/50"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <button
  onClick={() => {
    console.log("🟢 Send OTP button clicked");
    handleSendOtp();
  }}
  disabled={isSubmitting}
  className="w-full bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-2 rounded-lg hover:bg-gradient-to-l transition"
>
  {isSubmitting ? "Sending OTP..." : "Send OTP"}
</button>

            <div className="flex items-center border border-white/20 rounded-lg px-3 py-2 bg-white/10 backdrop-blur-sm">
              <input
                type="text"
                placeholder="Enter OTP"
                className="w-full bg-transparent text-white outline-none placeholder-white/50"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>
            <button
              onClick={handleVerifyOtp}
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-green-700 to-teal-700 text-white py-2 rounded-lg hover:bg-gradient-to-l transition"
            >
              {isSubmitting ? 'Verifying...' : 'Verify & Login'}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center border border-white/20 rounded-lg px-3 py-2 bg-white/10 backdrop-blur-sm">
              <FiMail className="text-white mr-2" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent text-white outline-none placeholder-white/50"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="flex items-center border border-white/20 rounded-lg px-3 py-2 bg-white/10 backdrop-blur-sm">
              <input
                type="password"
                placeholder="Enter password"
                className="w-full bg-transparent text-white outline-none placeholder-white/50"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button
              onClick={isRegistering ? handleEmailRegister : handleEmailLogin}
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-blue-700 to-indigo-700 text-slate-200 py-2 rounded-lg hover:bg-gradient-to-l transition"
            >
              {isSubmitting ? (isRegistering ? 'Registering...' : 'Logging in...') : isRegistering ? 'Register with Email' : 'Login with Email'}
            </button>
            <button
              onClick={() => setIsRegistering(!isRegistering)}
              className="text-blue-300 hover:text-blue-500 w-full text-center block"
            >
              {isRegistering ? 'Already have an account? Login' : 'New user? Register'}
            </button>
          </div>
        )}

        <button
          onClick={() => setUseEmailLogin(!useEmailLogin)}
          className="text-blue-300 hover:text-blue-500 w-full text-center block"
        >
          {useEmailLogin ? 'Login with Phone' : 'Login with Email'}
        </button>

        <div className="text-center mt-4">
          <button className="flex items-center justify-center w-full border border-white/20 py-2 rounded-lg hover:bg-white/10 backdrop-blur-sm transition">
            <FaGoogle className="mr-2 text-red-500" /><span className='text-slate-300'>Login with Google</span> 
          </button>
        </div>

        <ToastContainer />
      </div>
    </div>
  );
}
