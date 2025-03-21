"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const BookingsPage: React.FC = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isModalOpen, setModalOpen] = useState<boolean>(false);
  const [bookingToDelete, setBookingToDelete] = useState<number | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchBookings = async () => {
      const token = localStorage.getItem('token');

      if (!token) {
        router.push('/login');
        return;
      }

      try {
        const response = await fetch('/api/get-bookings', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch bookings');
        }

        const data = await response.json();
        setBookings(data);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError('An unknown error occurred');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [router]);

  const handleEditBooking = (id: number) => {
    router.push(`/dashboard/edit-booking/${id}`);
  };

  const handleDeleteBooking = async () => {
    if (bookingToDelete === null) return; // Safety check

    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`/api/delete-booking/${bookingToDelete}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to delete booking');
      }

      setBookings(bookings.filter((booking) => booking.id !== bookingToDelete));
      toast.success('Booking deleted successfully!', {
        position: 'top-right',
        autoClose: 3000,
      });
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      }
    } finally {
      setModalOpen(false); // Close modal after deletion
      setBookingToDelete(null); // Reset booking to delete
    }
  };

  return (
    <div className="p-6 bg-gradient-to-r from-green-100 to-blue-100 min-h-screen flex flex-col items-center">
      <ToastContainer />
      <h1 className="text-4xl font-bold mb-8 text-center text-green-700">Your Bookings</h1>
      {error && <p className="text-red-500 text-center">{error}</p>}

      {loading ? (
        <div className="flex justify-center items-center">
          <div className="loader"></div>
        </div>
      ) : bookings.length === 0 ? (
        <p className="text-center text-gray-600">No bookings found.</p>
      ) : (
        <ul className="space-y-6">
          {bookings.map((booking) => (
            <li key={booking.id} className="bg-white shadow-lg rounded-xl p-5 flex flex-col sm:flex-row items-center gap-5 transition-transform transform hover:scale-105">
              <img
                src={booking.listing_image || '/placeholder.jpg'}
                alt={booking.tour_title}
                className="w-full sm:w-1/3 h-48 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-green-600 mb-2">{booking.tour_title}</h2>
                <p className="text-gray-700"><strong>Group Size:</strong> {booking.group_size}</p>
                <p className="text-gray-700"><strong>Start Date:</strong> {new Date(booking.start_date).toLocaleDateString()}</p>
                <p className="text-gray-700"><strong>End Date:</strong> {new Date(booking.end_date).toLocaleDateString()}</p>
                <p className="text-gray-700"><strong>Total Price:</strong> NPR {booking.total_price}</p>
                <p className={`mt-2 font-semibold ${booking.booking_status === 'confirmed' ? 'text-green-500' : 'text-yellow-500'}`}>
                  Status: {booking.booking_status === 'confirmed' ? '✅ Confirmed' : '🕗 Processing'}
                </p>
                <div className="mt-2 flex space-x-2">
                  <button
                    onClick={() => handleEditBooking(booking.id)}
                    className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition duration-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      setBookingToDelete(booking.id);
                      setModalOpen(true);
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition duration-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Confirmation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm mx-auto">
            <h2 className="text-lg font-semibold mb-4">Confirm Deletion</h2>
            <p>Are you sure you want to delete this booking?</p>
            <div className="mt-4 flex justify-end space-x-2">
              <button
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteBooking}
                className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition duration-200"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingsPage;
