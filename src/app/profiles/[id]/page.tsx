'use client';

import { useEffect, useState } from "react";
import {
  PhoneIcon,
  EnvelopeIcon,
  BriefcaseIcon,
  PaperAirplaneIcon,
  UsersIcon
} from "@heroicons/react/24/solid";
import Link from "next/link";

interface User {
  id: number;
  name: string;
  profession?: string;
  bio?: string;
  profile_image_url?: string;
  ktmcoins?: number;
  email?: string;
  phone?: string;
}

interface Props {
  params: { id: string };
}

interface SimilarUser {
  id: number;
  name: string;
  profession?: string;
  profile_image_url?: string;
}

export default function UserProfileDetail({ params }: Props) {
  const { id } = params;

  const [user, setUser] = useState<User | null>(null);
  const [similarUsers, setSimilarUsers] = useState<SimilarUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Contact form state
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactStatus, setContactStatus] = useState<string | null>(null);

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("token"));
  }, []);

  useEffect(() => {
    if (!id) return;

    async function fetchUser() {
      try {
        const res = await fetch(`/api/get-user-by-id/${id}`);

        if (!res.ok) {
          if (res.status === 404) setError("User not found");
          else setError("Failed to fetch user data");
          setUser(null);
          setLoading(false);
          return;
        }

        const data = await res.json();
        setUser(data);
        setError(null);

        if (data.profession) {
          fetchSimilarUsers(data.profession, data.id);
        }
      } catch {
        setError("Error fetching user data");
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    async function fetchSimilarUsers(profession: string, excludeId: number) {
      try {
        const res = await fetch(
          `/api/get-users-by-profession?profession=${encodeURIComponent(profession)}`
        );
        if (res.ok) {
          const users: SimilarUser[] = await res.json();
          setSimilarUsers(users.filter((u) => u.id !== excludeId));
        }
      } catch (err) {
        console.error("Failed to fetch similar users", err);
      }
    }

    fetchUser();
  }, [id]);

  // Validation functions
  const validateName = (name: string) => /^[a-zA-Z\s]{2,50}$/.test(name);
  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone: string) => /^\d{10}$/.test(phone);

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Check required fields
    if (!senderName.trim() || !senderEmail.trim() || !contactMessage.trim()) {
      setContactStatus("Please fill in all fields.");
      return;
    }

    // Validate name
    if (!validateName(senderName)) {
      setContactStatus("Name must be 2-50 letters.");
      return;
    }

    // Validate email
    if (!validateEmail(senderEmail)) {
      setContactStatus("Invalid email format.");
      return;
    }

    // Validate phone (if exists)
    if (user?.phone && !validatePhone(user.phone)) {
      setContactStatus("Phone number must be 10 digits.");
      return;
    }

    try {
      const res = await fetch("/api/send-contact-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: senderName,
          email: senderEmail,
          message: contactMessage,
          recipientEmail: user?.email,
        }),
      });

      if (res.ok) {
        setContactStatus("Message sent successfully!");
        setSenderName("");
        setSenderEmail("");
        setContactMessage("");
      } else {
        setContactStatus("Failed to send message.");
      }
    } catch {
      setContactStatus("Error sending message.");
    }
  }

  if (loading) return <div className="p-4 text-center">Loading...</div>;
  if (error) return <div className="p-4 text-center text-red-600">{error}</div>;
  if (!user) return <div className="p-4 text-center">No user data</div>;

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 p-6 animate-fade-in">
      {/* Left: Profile */}
      <div className="md:col-span-2 backdrop-blur-md bg-white/70 rounded-xl shadow-lg p-8">
        <div className="flex flex-col items-center text-center">
          <img
            src={user.profile_image_url || "/uploads/user_nopic.jpg"}
            alt={`${user.name} profile`}
            className="w-36 h-36 rounded-full object-cover border-4 border-blue-500 shadow-md transition hover:scale-105"
          />
          <h1 className="text-4xl font-extrabold text-gray-900 mt-4">{user.name}</h1>
          {user.profession && (
            <p className="mt-1 text-lg text-blue-800 flex items-center gap-2">
              <BriefcaseIcon className="w-5 h-5" /> {user.profession}
            </p>
          )}
        </div>

        {user.bio && (
          <div className="mt-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Bio</h2>
            <p className="whitespace-pre-line text-gray-700 text-lg leading-relaxed">{user.bio}</p>
          </div>
        )}
      </div>

      {/* Right: Sidebar */}
      <aside className="bg-gradient-to-b from-blue-100 via-white to-blue-50 p-6 rounded-xl shadow-xl space-y-8">
        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <PhoneIcon className="w-5 h-5 text-blue-700" /> Call
          </h3>
          {isLoggedIn && user.phone ? (
            <p className="text-gray-800">{user.phone}</p>
          ) : (
            <p className="text-sm text-gray-500 italic">Please login to view phone number</p>
          )}
        </div>

        {/* Contact Form */}
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <EnvelopeIcon className="w-5 h-5 text-blue-700" /> Send a message to {user.name}
          </h3>
          <form onSubmit={handleContactSubmit} className="space-y-3">
            <input
              type="text"
              placeholder="Your Name"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400"
            />
            <textarea
              rows={4}
              placeholder="Write your message here..."
              value={contactMessage}
              onChange={(e) => setContactMessage(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition flex justify-center items-center gap-2"
            >
              <PaperAirplaneIcon className="w-5 h-5" /> Send Message
            </button>
          </form>
          {contactStatus && <p className="mt-2 text-sm text-blue-600">{contactStatus}</p>}
        </div>

        {/* Similar Professionals */}
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <UsersIcon className="w-5 h-5 text-blue-700" /> Similar Professionals
          </h3>
          {similarUsers.length > 0 ? (
            <ul className="space-y-4 max-h-64 overflow-y-auto pr-2">
              {similarUsers.map((simUser) => (
                <li key={simUser.id}>
                  <Link
                    href={`/profiles/${simUser.id}`}
                    className="flex items-center gap-4 hover:bg-blue-50 p-2 rounded-md transition"
                  >
                    <img
                      src={simUser.profile_image_url || "/uploads/user_nopic.jpg"}
                      alt={simUser.name}
                      className="w-12 h-12 rounded-full object-cover border border-blue-200"
                    />
                    <div>
                      <p className="font-medium text-gray-900">{simUser.name}</p>
                      {simUser.profession && <p className="text-sm text-gray-600">{simUser.profession}</p>}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No similar professionals found.</p>
          )}
        </div>
      </aside>
    </div>
  );
}
