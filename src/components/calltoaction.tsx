import Link from 'next/link';
import { useState, FormEvent, useCallback } from 'react';
import { useRouter } from 'next/navigation';

const CallToAction = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>(''); 
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>(''); 
  const [isResending, setIsResending] = useState<boolean>(false);
  const router = useRouter();

  // Function to handle form submission
  const handleSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(''); // Reset the message each time

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data: { success: boolean; message: string; pendingVerification?: boolean } = await res.json();

      if (data.success) {
        setMessage('Please check your email for the verification link.');
        setMessageType('success');
        setEmail('');
        if (data.pendingVerification) {
          handleResendVerification(); // Automatically handle resend logic for pending verification
        }
      } else {
        setMessage(data.message);
        setMessageType('error');
      }
    } catch (error) {
      console.error('Error subscribing:', error);
      setMessage('An error occurred. Please try again later.');
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  }, [email]); // useCallback to memoize the handler and prevent unnecessary re-renders

  // Function to resend the verification email
  const handleResendVerification = useCallback(async () => {
    setIsResending(true);
    try {
      const res = await fetch(`/api/resend-newsletter-verification?email=${email}`);
      const data = await res.json();

      if (data.success) {
        setMessage('Verification email has been sent again. Please check your inbox.');
        setMessageType('success');
      } else {
        setMessage(data.message || 'Failed to resend verification email.');
        setMessageType('error');
      }
    } catch (error) {
      setMessage('An error occurred while resending the verification email.');
      setMessageType('error');
    } finally {
      setIsResending(false);
    }
  }, [email]); // useCallback for memoization

  // Optimize the input change handler to avoid unnecessary re-renders
  const handleEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  }, []);

  return (
    <div className="bg-blue-900 text-slate-800 py-8 px-4 md:px-12 text-center">
      <p className="text-lg md:text-xl font-semibold mb-4 text-slate-200">
        Subscribe to our newsletter
      </p>
      <div className="flex justify-center mb-4">
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row items-center">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={handleEmailChange}
            required
            className="rounded-lg px-4 py-2 mb-2 md:mb-0 md:mr-2 text-slate-900"
          />
          <button
            type="submit"
            className="bg-amber-400 text-lg rounded-lg px-6 py-3 shadow-md hover:bg-amber-500 focus:outline-none focus:ring focus:ring-gray-50"
            disabled={loading} // Disable the button when loading
          >
            {loading ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>
      </div>

      {/* Fancy success/error message display */}
      {message && (
        <div
          className={`mt-4 p-4 rounded-lg ${messageType === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
        >
          <p className="font-semibold">{message}</p>
        </div>
      )}

      {/* If the user was pending verification, show the "Resend Verification Email" button */}
      {isResending && (
        <div className="mt-4">
          <button
            onClick={handleResendVerification}
            className="bg-blue-500 text-white rounded-lg px-6 py-3 shadow-md hover:bg-blue-600 focus:outline-none"
            disabled={isResending}
          >
            {isResending ? 'Resending...' : 'Resend Verification Email'}
          </button>
        </div>
      )}

   
    </div>
  );
};

export default CallToAction;
