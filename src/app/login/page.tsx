"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth, AuthContextProps } from '@/context/AuthContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface LoginResponse {
  token: string;
  email: string;
}

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const { login }: AuthContextProps = useAuth();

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
  
  

  const handleGoogleResponse = async (response: any) => {
    const idToken = response.credential;
    console.log(idToken);

    try {
      const res = await fetch('/api/login/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });

      if (res.ok) {
        const data: LoginResponse = await res.json();
        localStorage.setItem('token', data.token);
        login(data.token);
        router.push('/dashboard');
      } else {
        toast.error('Google login failed. Please try again.');
      }
    } catch (error) {
      toast.error('Google login failed. Please try again.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    setIsSubmitting(false);

    if (res.ok) {
      const data: LoginResponse = await res.json();
      localStorage.setItem('token', data.token);
      login(data.token);
      router.push('/dashboard');
    } else if (res.status === 403) {
      toast.warning('Please verify your email.');
      router.push('/verify-email');
    } else if (res.status === 401) {
      toast.error('Invalid email or password.');
    } else {
      toast.error('Login failed. Please try again later.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-700 py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6 bg-slate-800 rounded-lg shadow-lg p-6 transition-transform transform hover:scale-105">
        <h2 className="text-center text-4xl font-bold text-emerald-500 mb-4 animate-bounce">
          🚀 Welcome Back!
        </h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="sr-only">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-md block w-full px-3 py-2 border border-slate-700 placeholder-slate-500 text-slate-100 bg-slate-900 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition duration-200"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="appearance-none rounded-md block w-full px-3 py-2 border border-slate-700 placeholder-slate-500 text-slate-100 bg-slate-900 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition duration-200"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md transition duration-200"
          >
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>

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
