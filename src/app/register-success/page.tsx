"use client"
import Link from 'next/link';
import { useEffect } from 'react';

const RegisterSuccess = () => {
  useEffect(() => {
    const emojis = document.querySelectorAll('.emoji');
    emojis.forEach((emoji) => {
      emoji.classList.add('animate');
    });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-700 py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-slate-800 rounded-lg shadow-lg p-6 text-center">
        <h1 className="text-4xl font-bold mb-4 text-emerald-500">
          🎉 Registration Successful! 🎉
        </h1>
        <p className="text-lg text-gray-300 mb-6">
          Please check your email for a verification link.
        </p>
        <p className="text-5xl mb-4">
          <span className="emoji">✨</span>
          <span className="emoji">🚀</span>
          <span className="emoji">🎈</span>
        </p>
        <Link 
          href="/verify-email" 
          className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition duration-200"
        >
          Resend Verification Email
        </Link>
      </div>
      <style jsx>{`
        .emoji {
          display: inline-block;
          font-size: 2.5rem;
          transition: transform 0.3s ease;
        }
        .animate {
          animation: bounce 0.6s infinite alternate;
        }
        @keyframes bounce {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </div>
  );
};

export default RegisterSuccess;
