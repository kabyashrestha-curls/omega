"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const VerifyEmail: React.FC = () => {
  const router = useRouter();
  const [isVerifying, setIsVerifying] = useState(true);
  const [verificationFailed, setVerificationFailed] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const token = query.get('token');

    const verifyEmail = async () => {
      if (token) {
        const res = await fetch(`/api/verify-email?token=${token}`);
        if (res.ok) {
          toast.success('Email verified successfully! Redirecting to login...');
          setTimeout(() => router.push('/login'), 2000); // Redirect to login after a short delay
        } else {
          setVerificationFailed(true);
          toast.error('Verification failed. Please try again or resend verification.');
        }
      } else {
        setVerificationFailed(true);
        toast.error('Invalid or missing token.');
      }
      setIsVerifying(false);
    };

    verifyEmail();
  }, [router]);

  const handleResendVerification = async () => {
    if (email && validateEmail(email)) {
      const res = await fetch('/api/resend-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setResendSuccess(true);
        setVerificationFailed(false); // Reset verificationFailed on successful resend
        toast.success('Verification email resent! Check your inbox.');
      } else {
        toast.error('Failed to resend verification email. Please try again.');
      }
    } else {
      toast.error('Please enter a valid email address.');
    }
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  return (
    <div className="min-h-screen flex  flex-col items-center justify-center bg-slate-800 text-slate-100">
      {isVerifying ? (
        <p>Verifying your email...</p>
      ) : verificationFailed ? (
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Email Verification Failed</h2>
          <p className="mb-6">It looks like your email couldn't be verified. Please try again.</p>

          {/* Form to resend verification email */}
          <div>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-md px-3 py-2 bg-slate-700 text-white focus:ring-emerald-500 focus:border-emerald-500"
            />
            <button
              onClick={handleResendVerification}
              className="ml-2 py-2 px-4 bg-emerald-700 hover:bg-emerald-600 text-white rounded-md"
            >
              Resend Verification Email
            </button>
          </div>
          {resendSuccess && (
            <p className="mt-4 text-green-400">Verification email resent! Check your inbox.</p>
          )}
        </div>
      ) : resendSuccess ? (
        <p>Verification email resent! Check your inbox.</p>
      ) : (
        <p>Email verified! Redirecting to login...</p>
      )}
      <ToastContainer />
    </div>
  );
};

export default VerifyEmail;
