import React from 'react';

export interface PhoneNumberSectionProps {
  userPhone: string | null;
  isLoggedIn: boolean;
}

const PhoneNumberSection: React.FC<PhoneNumberSectionProps> = ({ userPhone, isLoggedIn }) => {
  return (
    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-4 rounded-lg shadow-lg mt-6 text-white flex items-center justify-between">
      <div className="flex items-center gap-3">
        <svg
          className="w-6 h-6 text-white animate-pulse"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-.586 1.414l-1.293 1.293a16.02 16.02 0 006.586 6.586l1.293-1.293A2 2 0 0115 15h2a2 2 0 012 2v2a2 2 0 01-2 2h-.5C10.253 21 3 13.747 3 5.5V5z"
          />
        </svg>
        <div>
          <p className="text-sm">Call the Property Owner</p>
          <p className="text-xl font-bold">{isLoggedIn ? userPhone : 'Login to view'}</p>
        </div>
      </div>
      {!isLoggedIn && (
        <a
          href="/login"
          className="bg-white text-blue-600 font-semibold px-4 py-2 rounded shadow hover:bg-gray-100"
        >
          Login
        </a>
      )}
    </div>
  );
};

export default PhoneNumberSection;
