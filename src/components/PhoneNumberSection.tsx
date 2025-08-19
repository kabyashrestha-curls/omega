import { FaPhoneSquareAlt } from 'react-icons/fa';
import QRCode from 'react-qr-code';
import { useState } from 'react';

interface PhoneNumberSectionProps {
  phoneNumber: string;
}

const PhoneNumberSection: React.FC<PhoneNumberSectionProps> = ({ phoneNumber }) => {
  const [showQR, setShowQR] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);

  if (!phoneNumber || phoneNumber === "null") return null;

  return (
    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 rounded-2xl shadow-xl mt-6 text-white flex flex-col transition-transform transform hover:scale-105">
      
      {/* Header with left-aligned text and right-aligned button */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <FaPhoneSquareAlt className="w-8 h-8 animate-pulse flex-shrink-0" />
          <div className="flex flex-col">
            <p className="text-sm font-medium tracking-wide">Call the Property Owner</p>
            {paymentDone && (
              <p className="text-xl font-bold mt-1">{phoneNumber}</p>
            )}
          </div>
        </div>

        {!showQR && !paymentDone && (
          <button
            onClick={() => setShowQR(true)}
            className="bg-white text-blue-600 font-semibold px-5 py-2 rounded-lg shadow hover:shadow-md hover:bg-gray-100 transition-all duration-300"
          >
            Scan to View
          </button>
        )}
      </div>

      {/* QR Code and Payment Button, centered */} 
      {showQR && !paymentDone && ( <div className="flex flex-col items-center mt-6 space-y-4"> 
        <div className="bg-white p-4 rounded-xl shadow-lg">
           <img src="/uploads/qrcode.jpg" alt="Payment QR Code" className="w-44 h-44 object-contain" />
       </div>

          <button
            onClick={() => setPaymentDone(true)}
            className="bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-green-600 hover:shadow-xl transition-all duration-300"
          >
            Confirm Payment
          </button>
        </div>
      )}
    </div>
  );
};

export default PhoneNumberSection;
