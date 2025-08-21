'use client';

import { useEffect, useState } from "react";
import { EnvelopeIcon, UsersIcon, PhoneIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

interface User {
  id: number;
  name: string;
  profession?: string;
  bio?: string;
  profile_image_url?: string;
  cover_image_url?: string;
  youtube_url?: string;
  ktmcoins?: number;
  email?: string;
  phone?: string;
  slug?: string; // new optional slug
}

interface Props {
  params: { slug: string[] }; // catch-all slug
}

interface SimilarUser {
  id: number;
  name: string;
  profession?: string;
  profile_image_url?: string;
  slug?: string;
}

// Helper to get YouTube embed URL
function getYouTubeEmbedUrl(url?: string): string {
  if (!url) return "https://www.youtube.com/embed/dQw4w9WgXcQ"; // fallback
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match?.[1] ? `https://www.youtube.com/embed/${match[1]}` : "https://www.youtube.com/embed/dQw4w9WgXcQ";
}

export default function UserProfilePage({ params }: Props) {
  const professionSlug = params.slug[0];
  const nameSlug = params.slug[1];

  const [user, setUser] = useState<User | null>(null);
  const [similarUsers, setSimilarUsers] = useState<SimilarUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showContactForm, setShowContactForm] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactStatus, setContactStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!professionSlug || !nameSlug) {
      setError("Invalid profile URL");
      setLoading(false);
      return;
    }

    async function fetchUser() {
      try {
        const res = await fetch(`/api/get-user-by-slug?profession=${professionSlug}&name=${nameSlug}`);
        if (!res.ok) {
          setError("User not found");
          setUser(null);
          setLoading(false);
          return;
        }
        const data: User = await res.json();
        setUser(data);

        if (data.profession) fetchSimilarUsers(data.profession, data.id);
      } catch {
        setError("Error fetching user data");
      } finally {
        setLoading(false);
      }
    }

    async function fetchSimilarUsers(profession: string, excludeId: number) {
      try {
        const res = await fetch(`/api/get-users-by-profession?profession=${encodeURIComponent(profession)}`);
        if (res.ok) {
          const users: SimilarUser[] = await res.json();
          setSimilarUsers(users.filter(u => u.id !== excludeId));
        }
      } catch (err) {
        console.error("Failed to fetch similar users", err);
      }
    }

    fetchUser();
  }, [professionSlug, nameSlug]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !contactMessage.trim()) {
      setContactStatus("Please fill in all fields");
      return;
    }

    try {
      const response = await fetch("/api/send-contact-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientId: user?.id,
          senderName,
          senderEmail,
          message: contactMessage,
        }),
      });

      if (response.ok) {
        setContactStatus("Message sent successfully!");
        setSenderName("");
        setSenderEmail("");
        setContactMessage("");
      } else {
        setContactStatus("Failed to send message. Please try again.");
      }
    } catch {
      setContactStatus("An error occurred. Please try again.");
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full"></div>
        <span className="ml-3 text-gray-600">Loading profile...</span>
      </div>
    );

  if (error || !user)
    return (
      <div className="min-h-screen flex items-center justify-center text-center">
        <div>
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold mb-2">{error || "User Not Found"}</h1>
          <p className="text-gray-600 mb-6">This profile does not exist or has been removed.</p>
          <Link
            href="/profiles"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Professionals
          </Link>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cover Section */}
      <div
        className="h-60 w-full relative bg-gray-200"
        style={{
          backgroundImage: `url(${user.cover_image_url || "/uploads/default-project-image.jpg"})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Profile Image */}
        <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-16 md:left-20 md:translate-x-0">
          <img
            src={user.profile_image_url || "/uploads/user_nopic.jpg"}
            alt={user.name}
            className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-20 grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        {/* Left Column: Info box + Contact Form */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow space-y-3">
            <h1 className="text-2xl font-bold">{user.name}</h1>
            {user.profession && <p className="text-blue-600 font-semibold">{user.profession}</p>}

            {/* Toggle Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowContactForm(false)}
                className={`flex-1 px-4 py-2 rounded flex items-center justify-center gap-2 transition-colors ${
                  !showContactForm
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-100 text-blue-600 border border-blue-600 hover:bg-blue-50"
                }`}
              >
                <PhoneIcon className="h-5 w-5" /> Phone
              </button>

              <button
                onClick={() => setShowContactForm(true)}
                className={`flex-1 px-4 py-2 rounded flex items-center justify-center gap-2 transition-colors ${
                  showContactForm
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-100 text-blue-600 border border-blue-600 hover:bg-blue-50"
                }`}
              >
                <EnvelopeIcon className="h-5 w-5" /> Contact
              </button>
            </div>
          </div>

          {showContactForm && (
            <div className="bg-white p-6 rounded-lg shadow space-y-4">
              <h2 className="text-xl font-bold mb-4">Contact {user.name}</h2>
              <form onSubmit={handleSendMessage} className="space-y-4">
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-blue-300"
                  required
                />
                <input
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="Your Email"
                  className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-blue-300"
                  required
                />
                <textarea
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  rows={4}
                  placeholder="Your Message"
                  className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-blue-300"
                  required
                />
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors"
                >
                  Send Message
                </button>
              </form>
              {contactStatus && (
                <p
                  className={`mt-2 p-2 rounded ${
                    contactStatus.includes("successfully")
                      ? "bg-green-50 text-green-800"
                      : "bg-red-50 text-red-800"
                  }`}
                >
                  {contactStatus}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Right Column: About + YouTube + Similar Professionals */}
        <div className="space-y-6 lg:col-span-2">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-3">About</h2>
            <p className="text-gray-600">{user.bio || "No bio available for this professional."}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Intro Video</h2>
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                className="w-full h-64 rounded-lg"
                src={getYouTubeEmbedUrl(user.youtube_url)}
                title="YouTube video"
                frameBorder="0"
                allowFullScreen
              />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center">
              <UsersIcon className="h-5 w-5 mr-2" /> Similar Professionals
            </h2>
            {similarUsers.length > 0 ? (
              <div className="space-y-4">
                {similarUsers.slice(0, 5).map((su) => (
                  <Link key={su.id} href={`/profiles/${su.slug || su.id}`}>
                    <div className="flex items-center cursor-pointer hover:bg-gray-50 p-3 rounded transition">
                      <img
                        src={su.profile_image_url || "/uploads/user_nopic.jpg"}
                        alt={su.name}
                        className="w-12 h-12 rounded-full mr-4 object-cover"
                      />
                      <div>
                        <p className="font-semibold">{su.name}</p>
                        {su.profession && <p className="text-sm text-gray-600">{su.profession}</p>}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No similar professionals found</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
