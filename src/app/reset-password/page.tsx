"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Link from 'next/link';

export default function ResetPassword() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resetToken, setResetToken] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get('token');
    if (!token) {
      toast.error("Invalid or missing token. Please try again.");
      router.push('/login'); // Redirect to login if token is missing
    } else {
      setResetToken(token); // Set the token in state when component mounts
    }
  }, []); // Run once when the component mounts

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (newPassword !== confirmPassword) {
        toast.error("Passwords do not match.");
        setIsSubmitting(false);
        return;
    }

    const res = await fetch('/api/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: resetToken, password: newPassword }),
    });

    setIsSubmitting(false);

    if (res.ok) {
        toast.success("Password reset successful! You can now log in.");
        // Delay the redirect to allow the toast to display
        setTimeout(() => {
            router.push('/login');
        }, 2000); // Redirect after 2 seconds
    } else {
        toast.error("Failed to reset password. Please try again.");
    }
};


  return (
    <div className="min-h-screen flex items-start justify-center bg-slate-700 py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6">
        <h2 className="mt-12 text-center text-3xl font-bold text-slate-100">
          Reset Your Password
        </h2>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="new-password" className="sr-only">New Password</label>
              <input
                id="new-password"
                name="new-password"
                type="password"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-slate-700 placeholder-slate-500 text-slate-100 bg-slate-800 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="confirm-password" className="sr-only">Confirm Password</label>
              <input
                id="confirm-password"
                name="confirm-password"
                type="password"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-slate-700 placeholder-slate-500 text-slate-100 bg-slate-800 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-slate-100 bg-emerald-700 hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
            >
              {isSubmitting ? 'Resetting...' : 'Reset Password'}
            </button>
          </div>
        </form>

        <div className="flex justify-between mt-4">
          <Link href="/login">
            <p className="text-slate-100 hover:underline cursor-pointer">Login</p>
          </Link>
          <Link href="/register">
            <p className="text-slate-100 hover:underline cursor-pointer">Register</p>
          </Link>
        </div>

        <ToastContainer
          position="top-right"
          autoClose={5000} // Set duration for toast visibility
          hideProgressBar={false}
          closeOnClick
          pauseOnHover
          draggable
          pauseOnFocusLoss
          theme="colored" // Optional, change theme
        />
      </div>
    </div>
  );
}
