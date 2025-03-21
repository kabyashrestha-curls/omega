import { FaPhoneSquareAlt, FaLock } from 'react-icons/fa';
import { useRouter } from 'next/navigation';

interface PhoneNumberSectionProps {
  isLoggedIn: boolean;
  phoneNumber: string;
}

const PhoneNumberSection: React.FC<PhoneNumberSectionProps> = ({ isLoggedIn, phoneNumber }) => {
  const router = useRouter();

  // Check for `null` or `"null"` values
  if (!phoneNumber || phoneNumber === "null") {
    return null; // Don't render the section if there's no valid phone number
  }

  if (isLoggedIn) {
    return (
      <p className="flex items-center gap-2 text-sm text-gray-700">
        <FaPhoneSquareAlt className="text-lg text-slate-400" />
        <span className="font-semibold text-sm text-slate-400">{phoneNumber}</span>
      </p>
    );
  } else {
    return (
      <div className="flex items-center gap-2 text-sm text-gray-700">
        <FaLock className="text-sm text-slate-400" />
        <p className="text-gray-600">Please log in to view the phone number</p>
        <button
          className="inline-flex items-center gap-2 px-4 py-2 mt-2 text-sm font-semibold text-teal-500 border border-teal-500 rounded-lg hover:bg-teal-500 hover:text-white transition-all duration-300 ease-in-out"
          onClick={() => router.push('/login')}
        >
          <span>Log In</span>
        </button>
      </div>
    );
  }
};

export default PhoneNumberSection;
