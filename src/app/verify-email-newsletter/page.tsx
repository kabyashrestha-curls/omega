"use client";

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

const VerifyEmailPage = () => {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>('verifying');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const verifyEmail = async () => {
      const token = searchParams?.get('token');
      
      if (!token) {
        setErrorMessage('Verification token is missing.');
        setStatus('error');
        return;
      }
  
      try {
        const res = await fetch(`/api/verify-email-newsletter?token=${token}`);
        const data = await res.json();
  
        if (res.ok) {
          setStatus('success');
        } else {
          setStatus('error');
          setErrorMessage(data.error || 'Verification failed.');
        }
      } catch (error) {
        setErrorMessage('An error occurred during verification.');
        setStatus('error');
      }
    };
  
    verifyEmail();
  }, [searchParams]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-700">
      <div className="bg-slate-300 p-8 rounded-lg shadow-md text-center w-96 animate__animated animate__fadeIn">
        {status === 'verifying' && (
          <>
            <h1 className="text-3xl font-semibold text-gray-600 mb-4">🔄 Verifying...</h1>
            <p className="mt-4 text-lg text-gray-600">Please wait while we verify your email address...</p>
            <div className="mt-4 animate-spin">🔄</div>
          </>
        )}
        {status === 'success' && (
          <>
            <h1 className="text-3xl font-semibold text-green-600 mb-4 animate__animated animate__zoomIn">
              🎉 Email Verified!
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Thank you for subscribing to our newsletter! You’ll receive occasional emails and special offers.
            </p>
            <div className="mt-4 text-4xl animate__animated animate__bounceIn">📬</div>
          </>
        )}
        {status === 'error' && (
          <>
            <h1 className="text-3xl font-semibold text-red-600 mb-4">❌ Verification Failed</h1>
            <p className="mt-4 text-lg text-gray-600">{errorMessage}</p>
            <div className="mt-4 text-3xl">😞</div>
          </>
        )}
      </div>
    </div>
  );
};

export default function PageWrapper() {
  return (
    <Suspense fallback={<p className="text-center mt-4">Loading...</p>}>
      <VerifyEmailPage />
    </Suspense>
  );
}
