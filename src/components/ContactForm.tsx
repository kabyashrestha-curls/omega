"use client"
import { useState } from 'react';

const ContactForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Sending...');

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        message,
      }),
    });

    const result = await res.json();
    if (result.success) {
      setStatus('Message sent successfully!');
      setName('');
      setEmail('');
      setMessage('');
    } else {
      setStatus('Failed to send message.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto p-6 bg-slate-600 shadow-md rounded-md">
      <div className="mb-4">
        <label htmlFor="name" className="block text-slate-300">Name</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="mt-1 p-2 w-full border rounded-md bg-slate-600 text-amber-400 border-slate-500 focus:ring focus:ring-amber-500 focus:outline-none"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="email" className="block text-slate-300">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="mt-1 p-2 w-full border rounded-md bg-slate-600 text-amber-400 border-slate-500 focus:ring focus:ring-amber-500 focus:outline-none"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="message" className="block text-slate-300">Message</label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          className="mt-1 p-2 w-full border rounded-md bg-slate-600 text-amber-400 border-slate-500 focus:ring focus:ring-amber-500 focus:outline-none"
        />
      </div>
      <button type="submit" className="px-4 py-2 bg-emerald-600 text-stone-100 rounded-md hover:bg-emerald-500">
        Send
      </button>
      <p className="mt-4 text-amber-400">{status}</p>
    </form>
  );
};

export default ContactForm;
