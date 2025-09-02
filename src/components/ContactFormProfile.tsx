"use client";
import { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface ContactFormProps {
  userSlug: string;
  name: string;
  senderName: string;
  setSenderName: (val: string) => void;
  senderEmail: string;
  setSenderEmail: (val: string) => void;
  message: string;
  setMessage: (val: string) => void;
  contactStatus: string | null;
  setContactStatus: (val: string | null) => void;
}

export default function ContactFormProfile({
  userSlug,
  name,
  senderName,
  setSenderName,
  senderEmail,
  setSenderEmail,
  message,
  setMessage,
  contactStatus,
  setContactStatus,
}: ContactFormProps) {
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setContactStatus("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: senderName,
          email: senderEmail,
          message,
          recipientSlug: userSlug,
          listingSlug: null,
          listingTitle: "User Profile Message", // fallback title
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setContactStatus("Message sent successfully!");
        toast.success("Message sent successfully!");
        setSenderName("");
        setSenderEmail("");
        setMessage("");
      } else {
        const msg = result.message || result.error || "Failed to send message.";
        setContactStatus(msg);
        toast.error(msg);
      }
    } catch (err) {
      console.error("Error sending message:", err);
      setContactStatus("An error occurred. Please try again.");
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow space-y-4">
      <h2 className="text-xl font-bold mb-4">Contact {name}</h2>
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
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          placeholder="Your Message"
          className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-blue-300"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors"
        >
          {loading ? "Sending..." : "Send Message"}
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
  );
}
