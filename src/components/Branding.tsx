import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Branding = () => {
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [copyrightText, setCopyrightText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchBranding = async () => {
      try {
        const { data } = await axios.get('/api/branding');
        setLogoUrl(data.logo_url || null);
        setCopyrightText(data.copyright_text || '');
      } catch (error) {
        console.error('Error fetching branding data:', error);
        toast.error('Error fetching branding data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchBranding();
  }, []);

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setLogoFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let newLogoUrl = logoUrl; // Keep existing logo URL unless a new one is uploaded
      if (logoFile) {
        const formData = new FormData();
        formData.append('file', logoFile);

        const uploadResponse = await axios.post('/api/upload-logo', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        newLogoUrl = uploadResponse.data.url;
      }

      await axios.post('/api/branding', {
        logo_url: newLogoUrl,
        copyright_text: copyrightText,
      });

      toast.success('Branding updated successfully');
    } catch (error) {
      console.error('Error updating branding data:', error);
      toast.error('Error updating branding data');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderSkeleton = () => (
    <div className="space-y-6">
      <div className="w-full h-8 bg-gray-700 rounded-md animate-pulse"></div>
      <div className="w-full h-16 bg-gray-700 rounded-md animate-pulse"></div>
      <div className="w-full h-8 bg-gray-700 rounded-md animate-pulse"></div>
      <div className="w-full h-12 bg-gray-700 rounded-md animate-pulse"></div>
      <div className="w-full h-12 bg-gray-700 rounded-md animate-pulse"></div>
    </div>
  );

  return (
    <div className="p-4">
      <ToastContainer />
      <h2 className="text-2xl mb-4">Update Branding</h2>
      {isLoading ? (
        renderSkeleton()
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2">Logo:</label>
            {logoUrl && (
              <div className="mb-2">
                <img src={logoUrl} alt="Current Logo" className="h-16 mb-2" />
              </div>
            )}
            <input type="file" accept="image/*" onChange={handleLogoChange} />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Copyright Text:</label>
            <input
              type="text"
              value={copyrightText}
              onChange={(e) => setCopyrightText(e.target.value)}
              className="border p-2 w-full text-slate-500"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Updating...' : 'Update Branding'}
          </button>
        </form>
      )}
    </div>
  );
};

export default Branding;
