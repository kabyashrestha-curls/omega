import { useState } from 'react';
import axios from 'axios';

interface SMSProps {
  phoneNumber: string;
  message: string;
}

const SMSComponent: React.FC<SMSProps> = ({ phoneNumber, message }) => {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const sendSMS = async () => {
    setSending(true);
    try {
      await axios.post('/api/send-sms', { phoneNumber, message }); // your backend endpoint
      setSent(true);
    } catch (err: any) {
      setError(err.message || 'Failed to send SMS');
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <button
        onClick={sendSMS}
        disabled={sending || sent}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg"
      >
        {sending ? 'Sending...' : sent ? 'Sent!' : 'Send SMS'}
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
};

export default SMSComponent;
