"use client";

import { useEffect, useState } from "react";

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
      } catch (err) {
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

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
  
    if (!senderName.trim() || !senderEmail.trim() || !contactMessage.trim()) {
      setContactStatus("Please fill in all fields.");
      return;
    }
  
    try {
      const res = await fetch("/api/send-contact-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: senderName,                  // ✅ must match what API expects
          email: senderEmail,                // ✅ must match what API expects
          message: contactMessage,
          recipientEmail: user?.email,       // ✅ pass recipient's email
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
    <div className="max-w-full mx-auto  grid grid-cols-1 md:grid-cols-3  ">
      {/* Left main area */}
      <div className="md:col-span-2 bg-stone-100 p-6">
        <div className="flex flex-col items-center">
          <img
            src={user.profile_image_url || "/uploads/user_nopic.jpg"}
            alt={`${user.name} profile`}
            className="w-32 h-32 rounded-full object-cover mb-4"
          />
          <h1 className="text-3xl font-bold">{user.name}</h1>
          {user.profession && <p className="text-gray-600 mt-1">{user.profession}</p>}
          {user.ktmcoins !== undefined && (
            <p className="mt-2 text-blue-600 font-semibold">KTM Coins: {user.ktmcoins}</p>
          )}
          {user.email && <p className="mt-2 text-gray-700">Email: {user.email}</p>}
          {isLoggedIn && user.phone ? (
            <p className="mt-1 text-gray-700">Phone: {user.phone}</p>
          ) : (
            <p className="mt-1 text-gray-500 italic">Please login to view phone number</p>
          )}
        </div>

        {user.bio && (
          <div className="mt-6">
            <h2 className="text-xl font-semibold">Bio</h2>
            <p className="whitespace-pre-line mt-2">{user.bio}</p>
          </div>
        )}
      </div>

      {/* Right sidebar */}
      <aside className="bg-stone-200 p-6">
        {/* Contact form */}
        <section className="mb-8">
          <h3 className="text-xl font-semibold mb-4">Contact {user.name}</h3>
          <form onSubmit={handleContactSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="w-full mb-2 p-2 border rounded-md"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              className="w-full mb-2 p-2 border rounded-md"
            />
            <textarea
              className="w-full p-2 border rounded-md"
              placeholder="Write your message here..."
              value={contactMessage}
              onChange={(e) => setContactMessage(e.target.value)}
              rows={4}
            />
            <button
              type="submit"
              className="mt-2 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
          {contactStatus && (
            <p className="mt-2 text-sm text-gray-700">{contactStatus}</p>
          )}
        </section>

        {/* Similar professionals */}
        <section>
          <h3 className="text-xl font-semibold mb-4">Similar Professionals</h3>
          {similarUsers.length > 0 ? (
            <ul className="space-y-4 max-h-64 overflow-y-auto">
              {similarUsers.map((simUser) => (
                <li key={simUser.id} className="flex items-center space-x-4">
                  <img
                    src={simUser.profile_image_url || "/uploads/user_nopic.jpg"}
                    alt={simUser.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium">{simUser.name}</p>
                    {simUser.profession && (
                      <p className="text-sm text-gray-600">{simUser.profession}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-600">No similar professionals found.</p>
          )}
        </section>
      </aside>
    </div>
  );
}
