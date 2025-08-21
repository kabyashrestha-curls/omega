import { FaPhoneSquareAlt, FaLock, FaUnlock } from 'react-icons/fa';
import { useState } from 'react';

interface PhoneNumberSectionProps {
  phoneNumber: string;
}

const PhoneNumberSection: React.FC<PhoneNumberSectionProps> = ({ phoneNumber }) => {
  const [showQR, setShowQR] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);

  if (!phoneNumber || phoneNumber === "null") return null;

  return (
    <div
      className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 rounded-2xl shadow-xl mt-6 text-white flex flex-col transition-transform transform hover:scale-105 cursor-pointer"
      onClick={() => !paymentDone && setShowQR(true)} // Entire section opens QR if payment not done
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <FaPhoneSquareAlt className="w-8 h-8 animate-pulse flex-shrink-0" />
          <div className="flex flex-col">
            <p className="text-sm font-medium tracking-wide">View The Phone Number</p>
            {paymentDone && (
              <p className="text-xl font-bold mt-1">{phoneNumber}</p>
            )}
          </div>
        </div>

        {/* Lock/Unlock icon */}
        {paymentDone ? (
          <FaUnlock className="text-white text-2xl hover:text-yellow-300 transition-colors" />
        ) : (
          <FaLock className="text-white text-2xl hover:text-yellow-300 transition-colors" />
        )}
      </div>

      {/* QR and Payment */}
      {showQR && !paymentDone && (
        <div className="flex flex-col items-center mt-6 space-y-4 text-center">
          <p className="text-sm mb-2">
            Pay Rs.10 to view the Phone Number and click the Verify Payment button down below.
          </p>
          <div className="bg-white p-4 rounded-xl shadow-lg">
            <img
              src="/uploads/qrcodebank.jpg"
              alt="Payment QR Code"
              className="w-44 h-44 object-contain"
            />
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation(); // Prevent toggling QR again
              setPaymentDone(true);
            }}
            className="bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-green-600 hover:shadow-xl transition-all duration-300"
          >
            Verify Payment
          </button>
        </div>
      )}
    </div>
  );
};

export default PhoneNumberSection;
