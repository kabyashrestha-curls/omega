// components/AdditionalDetailsForm.tsx
import React from 'react';

interface AdditionalDetailsFormProps {
  youtubeLink: string;
  phoneNumber: string;
  contactEmail: string;
  websiteLink: string;
  setYoutubeLink: (link: string) => void;
  setPhoneNumber: (phone: string) => void;
  setContactEmail: (email: string) => void;
  setWebsiteLink: (link: string) => void;
}

const AdditionalDetailsForm: React.FC<AdditionalDetailsFormProps> = ({
  youtubeLink,
  phoneNumber,
  contactEmail,
  websiteLink,
  setYoutubeLink,
  setPhoneNumber,
  setContactEmail,
  setWebsiteLink,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="youtubeLink" className="block text-lg font-medium mb-2">YouTube Video Link</label>
        <input
          id="youtubeLink"
          type="url"
          value={youtubeLink}
          onChange={(e) => setYoutubeLink(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
        />
      </div>

      <div>
        <label htmlFor="phoneNumber" className="block text-lg font-medium mb-2">Phone Number</label>
        <input
          id="phoneNumber"
          type="tel"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
        />
      </div>

      <div>
        <label htmlFor="contactEmail" className="block text-lg font-medium mb-2">Contact Email</label>
        <input
          id="contactEmail"
          type="email"
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
        />
      </div>

      <div>
        <label htmlFor="websiteLink" className="block text-lg font-medium mb-2">Website Link</label>
        <input
          id="websiteLink"
          type="url"
          value={websiteLink}
          onChange={(e) => setWebsiteLink(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
        />
      </div>
    </div>
  );
};

export default AdditionalDetailsForm;
