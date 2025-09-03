'use client';

import { EnvelopeIcon, PhoneIcon, EyeIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import ContactForm from "@/components/ContactFormProfile";

export interface UserInfoCardProps {
  name: string;
  profession?: string;
  phone?: string;
  province?: string;
  district?: string;
  municipality?: string;
  wardNumber?: number;
  showContactForm: boolean;
  setShowContactForm: (show: boolean) => void;
  isLoggedIn: boolean;
  userSlug: string;
  senderName: string;
  setSenderName: (name: string) => void;
  senderEmail: string;
  setSenderEmail: (email: string) => void;
  message: string;
  setMessage: (msg: string) => void;
  contactStatus: string | null;
  setContactStatus: (status: string | null) => void;
  views?: number;
}

export default function UserInfoCard({
  name,
  profession,
  phone,
  province,
  district,
  municipality,
  wardNumber,
  showContactForm,
  setShowContactForm,
  isLoggedIn,
  userSlug,
  senderName,
  setSenderName,
  senderEmail,
  setSenderEmail,
  message,
  setMessage,
  contactStatus,
  setContactStatus,
  views = 0,
}: UserInfoCardProps) {
  return (
    <div className="bg-white p-5 rounded-xl shadow space-y-5">
      {/* Name & Views */}
      <div className="flex flex-col items-center">
        <h1 className="text-xl font-bold">{name}</h1>
        {profession && <p className="text-blue-600 text-sm font-medium">{profession}</p>}

     {/* Address */}
{(province || district || municipality || wardNumber) && (
  <div className="mt-2 text-gray-400 text-xs text-center space-y-1">
    {(province || district) && (
      <p>
        {province}{province && district ? ", " : ""}{district}
      </p>
    )}
    {(municipality || wardNumber) && (
      <p>
        {municipality}{wardNumber ? ` - ${wardNumber}` : ""}
      </p>
    )}
  </div>
)}


        <div className="flex items-center mt-2 text-gray-500 space-x-1 bg-gray-100 px-3 py-1 rounded-full text-sm">
          <EyeIcon className="h-4 w-4" />
          <span>{views} view{views === 1 ? "" : "s"}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setShowContactForm(false)}
          className={`flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded transition-colors text-sm font-medium ${
            !showContactForm
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-gray-100 text-blue-600 border border-blue-600 hover:bg-blue-50"
          }`}
        >
          <PhoneIcon className="h-4 w-4" /> Call
        </button>

        <button
          onClick={() => setShowContactForm(true)}
          className={`flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded transition-colors text-sm font-medium ${
            showContactForm
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-gray-100 text-blue-600 border border-blue-600 hover:bg-blue-50"
          }`}
        >
          <EnvelopeIcon className="h-4 w-4" /> Email
        </button>
      </div>

      {/* Tab Content */}
      <div className="bg-gray-50 rounded-lg shadow-sm min-h-[100px] flex items-center justify-center p-4">
        {!showContactForm ? (
          <div className="flex flex-col items-center justify-center space-y-2 text-center">
            <p className="text-base font-semibold text-gray-800">
              {isLoggedIn ? phone : "Login to view phone number"}
            </p>
            {!isLoggedIn && (
              <Link
                href="/login"
                className="mt-1 bg-blue-600 text-white text-sm font-medium px-4 py-1 rounded hover:bg-blue-700 transition-colors"
              >
                Login
              </Link>
            )}
          </div>
        ) : (
          <div className="w-full">
            {isLoggedIn && userSlug ? (
              <ContactForm
                userSlug={userSlug}
                name={name}
                senderName={senderName}
                setSenderName={setSenderName}
                senderEmail={senderEmail}
                setSenderEmail={setSenderEmail}
                message={message}
                setMessage={setMessage}
                contactStatus={contactStatus}
                setContactStatus={setContactStatus}
              />
            ) : (
              <div className="text-center text-gray-800 text-sm">
                {isLoggedIn ? (
                  <p>Use the form below to contact this user.</p>
                ) : (
                  <>
                    <p className="text-base font-semibold">Login to contact this user.</p>
                    <Link
                      href="/login"
                      className="mt-1 inline-block bg-blue-600 text-white text-sm font-medium px-3 py-1 rounded hover:bg-blue-700 transition-colors"
                    >
                      Login
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
