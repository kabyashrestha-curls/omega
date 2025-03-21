"use client";
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const ContactForm = () => {
  const [contact, setContact] = useState({
    address: '',
    phone: '',
    email: '',
    hours: '',
    facebook_url: '',
    twitter_url: '',
    linkedin_url: '',
    map_iframe: '',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContactData();
  }, []);

  const fetchContactData = async () => {
    try {
      const response = await fetch('/api/get-contact');
      if (!response.ok) throw new Error('Failed to fetch contact information');
      const data = await response.json();
      setContact(data);
    } catch (error) {
      toast.error('Error fetching contact information');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event: { preventDefault: () => void; }) => {
    event.preventDefault();
    try {
      const response = await fetch('/api/update-contact', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contact),
      });
      if (!response.ok) throw new Error('Failed to update contact information');
      toast.success('Contact information updated successfully.');
    } catch (error) {
      toast.error('Error updating contact information');
    }
  };

  const handleChange = (event: { target: { name: any; value: any; }; }) => {
    const { name, value } = event.target;
    setContact({ ...contact, [name]: value });
  };

  if (loading) return <div className="text-center text-slate-400">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-slate-800 text-slate-200 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold text-emerald-400 mb-6">Update Contact Information</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(contact).filter(([key]) => key !== 'id').map(([key, value]) => (
          <div key={key} className="flex flex-col">
            <label className="text-slate-300 font-medium mb-1 capitalize">{key.replace(/_/g, ' ')}</label>
            <input
              name={key}
              value={value}
              onChange={handleChange}
              className="border border-slate-600 bg-slate-700 text-slate-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              type={key === 'email' ? 'email' : 'text'}
              required={['address', 'phone', 'email', 'hours'].includes(key)}
            />
          </div>
        ))}
        <button
          type="submit"
          className="col-span-1 md:col-span-2 py-2 px-4 bg-emerald-500 text-white rounded-lg hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-amber-300 text-sm"
        >
          Update Contact Information
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
