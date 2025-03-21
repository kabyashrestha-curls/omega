// pages/register.tsx

import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import Link from 'next/link';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Basic validation checks
  const validateForm = () => {
    if (name.trim().length === 0) {
      setError('Name is required');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Invalid email format');
      return false;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    setError(''); // Clear any previous error messages
    return true;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form inputs
    if (!validateForm()) return;

    setLoading(true); // Start loading

    try {
      const response = await axios.post('/api/register', { name, email, password });
      if (response.status === 201) {
        setLoading(false);
        // Redirect to a success page after registration
        router.push('/register-success');
      }
    } catch (error: any) {
      setError(error.response?.data?.error || 'Registration failed');
      setLoading(false); // Stop loading on error
    }
  };

  return (
    <form onSubmit={handleRegister} className="flex flex-col space-y-4">
      <h2 className="text-2xl font-bold">Register</h2>
      {error && <p className="text-red-500">{error}</p>}
      
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        className="p-2 border rounded"
        required
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        className="p-2 border rounded"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        className="p-2 border rounded"
        required
      />

      <button
        type="submit"
        className="p-2 bg-blue-500 text-white rounded"
        disabled={loading} // Disable button while loading
      >
        {loading ? 'Registering...' : 'Register'}
      </button>

      <p className="mt-4">
        Already have an account? <Link href="/login" className="text-blue-500">Login</Link>
      </p>
    </form>
  );
};

export default Register;
