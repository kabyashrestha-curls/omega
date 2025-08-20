import React from 'react';
import FormInput from './FormInput';

interface YouTubeLinkInputProps {
  youtubeLink: string;
  setYoutubeLink: React.Dispatch<React.SetStateAction<string>>;
}

const YouTubeLinkInput: React.FC<YouTubeLinkInputProps> = ({ youtubeLink, setYoutubeLink }) => {
  return (
    <FormInput
      id="youtubeLink"
      label="YouTube Video Link"
      value={youtubeLink}
      onChange={(e) => setYoutubeLink(e.target.value)}
      placeholder="Enter YouTube embed link"
    />
  );
};

export default YouTubeLinkInput;
