"use client";
import { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface ContactFormProps {
  ownerId: number;
  listingSlug: string;
  listingTitle: string;
}

const ListingContactForm: React.FC<ContactFormProps> = ({ ownerId, listingSlug, listingTitle }) => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [responseMessage, setResponseMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/send-contact-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          ...formData, 
          ownerId, 
          listingSlug, 
          listingTitle 
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        toast.success("Message sent successfully!");
        setResponseMessage("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        const msg = data.message || data.error || "Failed to send message.";
        toast.error(msg);
        setResponseMessage(msg);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Error sending message.");
      setResponseMessage("Error sending message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-700 p-6 rounded-lg shadow-lg max-w-md mx-auto">
      <h4 className="text-lg text-white mb-6">Message Property Owner</h4>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative">
          <input
            type="text"
            id="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="w-full px-4 py-3 text-white bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-600 transition duration-200"
          />
        </div>

        <div className="relative">
          <input
            type="email"
            id="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="w-full px-4 py-3 text-white bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-600 transition duration-200"
          />
        </div>

        <div className="relative">
          <textarea
            id="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            required
            className="w-full px-4 py-3 text-white bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-600 resize-none"
            rows={4}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-slate-600 text-white py-3 rounded-md hover:bg-teal-500 transition duration-300 ease-in-out"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>

      {responseMessage && (
        <p className="mt-4 text-center text-sm font-medium text-gray-300">
          {responseMessage}
        </p>
      )}
    </div>
  );
};

export default ListingContactForm;
