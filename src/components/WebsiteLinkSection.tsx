import { FaExternalLinkAlt } from 'react-icons/fa';

const WebsiteLinkSection: React.FC<{ websiteLink: string }> = ({ websiteLink }) => {
  if (!websiteLink || websiteLink === "null") {
    return null; // Don't render the section if there's no websiteLink or if it's a string "null"
  }

  return (
    <p className="flex items-center gap-2 text-sm text-gray-700">
      <a
        href={websiteLink}
        target="_blank"
        rel="dofollow"
        className="text-slate-400 hover:underline hover:text-teal-500 flex items-center gap-1"
      >
        <FaExternalLinkAlt className="text-sm" /> {websiteLink}
      </a>
    </p>
  );
};

export default WebsiteLinkSection;
