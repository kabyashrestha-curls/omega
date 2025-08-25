"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth, AuthContextProps } from '@/context/AuthContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface LoginResponse {
  token: string;
  email?: string;
  phone?: string;
}

export default function Login() {
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('phone');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const router = useRouter();
  const { login }: AuthContextProps = useAuth();

  // Initialize Google Sign-In on component mount
  useEffect(() => {
    const initializeGoogleSignIn = () => {
      window.google.accounts.id.initialize({
        client_id: '1074808866443-6370cn0a4vugv0b23gnotee2l6et7jt1.apps.googleusercontent.com',
        callback: handleGoogleResponse,
      });
      window.google.accounts.id.renderButton(
        document.getElementById("google-login-btn"),
        { theme: "outline", size: "large" }
      );
    };

    const googleScript = document.createElement("script");
    googleScript.src = "https://accounts.google.com/gsi/client";
    googleScript.onload = initializeGoogleSignIn;
    document.body.appendChild(googleScript);
  }, []);

  // Common function to handle post-login tasks
  const handlePostLogin = async (token: string) => {
    try {
      // Save token in localStorage and auth context
      localStorage.setItem('token', token);
      login(token);
  
      // Check if guest properties exist
      const guestSessionToken = localStorage.getItem('guestSessionToken');
      if (guestSessionToken) {
        const res = await fetch('/api/assign-guest-properties', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ sessionToken: guestSessionToken }),
        });
  
        if (res.ok) {
          console.log('Guest properties assigned successfully');
          localStorage.removeItem('guestSessionToken');
        } else {
          console.error('Failed to assign guest properties');
        }
      }
    } catch (err) {
      console.error('Error in post-login process:', err);
    } finally {
      router.push('/dashboard');
    }
  };
  

  // Handle Google login response
  const handleGoogleResponse = async (response: any) => {
    const idToken = response.credential;
    try {
      const res = await fetch('/api/login/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });

      if (res.ok) {
        const data: LoginResponse = await res.json();
        await handlePostLogin(data.token);
      } else {
        toast.error('Google login failed. Please try again.');
      }
    } catch (error) {
      toast.error('Google login failed. Please try again.');
    }
  };

  // Handle email login
  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      setIsSubmitting(false);

      if (res.ok) {
        const data: LoginResponse = await res.json();
        await handlePostLogin(data.token);
      } else if (res.status === 403) {
        toast.warning('Please verify your email.');
        router.push('/verify-email');
      } else if (res.status === 401) {
        toast.error('Invalid email or password.');
      } else {
        toast.error('Login failed. Please try again later.');
      }
    } catch (err) {
      setIsSubmitting(false);
      toast.error('Login failed. Please try again later.');
      console.error(err);
    }
  };

  // Handle sending OTP for phone login
  const handleSendOtp = async () => {
    if (!phone) {
      toast.error('Please enter your phone number.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });

      setIsSubmitting(false);
      if (res.ok) {
        toast.success('OTP sent successfully!');
        setOtpSent(true);
      } else {
        toast.error('Failed to send OTP. Please try again.');
      }
    } catch (error) {
      setIsSubmitting(false);
      toast.error('Error sending OTP. Try again.');
    }
  };

  // Handle OTP verification for phone login
  const handleVerifyOtp = async () => {
    if (!otp) {
      toast.error('Please enter the OTP.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, otp }),
      });

      setIsSubmitting(false);
      if (res.ok) {
        const data: LoginResponse = await res.json();
        await handlePostLogin(data.token);
      } else {
        toast.error('Invalid OTP. Please try again.');
      }
    } catch (error) {
      setIsSubmitting(false);
      toast.error('OTP verification failed. Try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-700 py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6 bg-slate-800 rounded-lg shadow-lg p-6">
        <h2 className="text-center text-2xl font-bold text-emerald-500 mb-4">🚀 Welcome</h2>

        <div className="flex justify-center space-x-4">
          <button
            onClick={() => setLoginMethod('phone')}
            className={`px-4 py-2 rounded ${loginMethod === 'phone' ? 'bg-emerald-600 text-white' : 'bg-slate-600 text-gray-300'}`}
          >
            Phone Login
          </button>
          <button
            onClick={() => setLoginMethod('email')}
            className={`px-4 py-2 rounded ${loginMethod === 'email' ? 'bg-emerald-600 text-white' : 'bg-slate-600 text-gray-300'}`}
          >
            Email Login
          </button>
        </div>

        {loginMethod === 'email' ? (
          <form className="space-y-6" onSubmit={handleEmailLogin}>
            <input
              type="email"
              className="w-full p-2 border border-slate-700 rounded bg-slate-900 text-white"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              className="w-full p-2 border border-slate-700 rounded bg-slate-900 text-white"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="w-full bg-emerald-600 text-white py-2 rounded">
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>
          </form>
        ) : (
          <>
            <input
              type="text"
              className="w-full p-2 border border-slate-700 rounded bg-slate-900 text-white"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            {otpSent ? (
              <>
                <input
                  type="text"
                  className="w-full p-2 border border-slate-700 rounded bg-slate-900 text-white"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
                <button onClick={handleVerifyOtp} className="w-full bg-emerald-600 text-white py-2 rounded">
                  Verify OTP
                </button>
              </>
            ) : (
              <button onClick={handleSendOtp} className="w-full bg-emerald-600 text-white py-2 rounded">
                Send OTP
              </button>
            )}
          </>
        )}

        <div id="google-login-btn" className="mt-6 flex justify-center"></div>

        <div className="text-center mt-4">
          <Link href="/register" className="text-emerald-500 hover:text-emerald-400">
            Don't have an account? Register here.
          </Link>
        </div>

        <div className="text-center mt-4">
          <Link href="/request-password-reset" className="text-emerald-500 hover:text-emerald-400">
            Forgot your password? Reset it here.
          </Link>
        </div>

        <ToastContainer />
      </div>
    </div>
  );
}
