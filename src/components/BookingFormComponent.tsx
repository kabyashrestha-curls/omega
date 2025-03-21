import React, { useState } from 'react';

interface BookingFormComponentProps {
  onSubmit: (name: string, email: string) => void;
}

const BookingFormComponent: React.FC<BookingFormComponentProps> = ({ onSubmit }) => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(name, email);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <h4 className="text-lg font-semibold mb-2">Complete Your Booking</h4>
      <p className="text-sm text-gray-600 mb-2">Booking will automatically create your account.</p>
      <div className="mb-4">
        <label className="block text-sm font-bold mb-2" htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full px-3 py-2 border rounded"
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-bold mb-2" htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-3 py-2 border rounded"
        />
      </div>
      <button type="submit" className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
        Confirm Booking
      </button>
    </form>
  );
};

export default BookingFormComponent;
