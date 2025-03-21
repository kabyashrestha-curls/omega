"use client";
import { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { FaTrash } from 'react-icons/fa';

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

interface TeamMember {
  name: string;
  position: string;
  biography: string;
  email: string;
  socialLinks: string;
  phone: string;
  avatarImageUrl: string;
}

interface AboutData {
  title: string;
  image_url: string;
  description: string;
  our_team: TeamMember[];
}

const About = () => {
  const [aboutData, setAboutData] = useState<AboutData | null>(null);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [avatarFiles, setAvatarFiles] = useState<(File | null)[]>([]);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setToken(localStorage.getItem('token'));
    }
  }, []);

  useEffect(() => {
    fetch('/api/get-about')
      .then(response => response.json())
      .then(data => {
        setAboutData(data);
        setTeamMembers(data.our_team || []);
        setAvatarFiles(data.our_team.map(() => null));
      });
  }, []);

  const handleInputChange = (field: keyof AboutData, value: string) => {
    setAboutData(prevData => ({
      ...prevData!,
      [field]: value
    }));
  };

  const handleTeamMemberChange = (index: number, field: keyof TeamMember, value: string) => {
    const updatedMembers = [...teamMembers];
    updatedMembers[index][field] = value;
    setTeamMembers(updatedMembers);
  };

  const handleTeamMemberAvatarChange = (index: number, file: File | null) => {
    const updatedFiles = [...avatarFiles];
    updatedFiles[index] = file;
    setAvatarFiles(updatedFiles);
  };

  const handleAddTeamMember = () => {
    setTeamMembers([...teamMembers, { name: '', position: '', biography: '', email: '', socialLinks: '', phone: '', avatarImageUrl: '' }]);
    setAvatarFiles([...avatarFiles, null]);
  };

  const handleRemoveTeamMember = (index: number) => {
    const updatedMembers = teamMembers.filter((_, i) => i !== index);
    const updatedFiles = avatarFiles.filter((_, i) => i !== index);
    setTeamMembers(updatedMembers);
    setAvatarFiles(updatedFiles);
  };

  const handleSave = async () => {
    const formData = new FormData();
    if (aboutData) {
      formData.append('title', aboutData.title);
      formData.append('description', aboutData.description);
      formData.append('our_team', JSON.stringify(teamMembers));

      if (imageFile) {
        formData.append('image', imageFile);
      } else {
        formData.append('existing_image_url', aboutData.image_url); // Include existing image URL
      }
    }

    avatarFiles.forEach((file, index) => {
      if (file) {
        formData.append(`avatar-${index}`, file);
      }
    });

    try {
      const response = await fetch('/api/update-about', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      const result = await response.json();
      if (response.ok) {
        toast.success("About data updated successfully!");
        // Re-fetch data to update state with new images
        fetch('/api/get-about')
          .then(response => response.json())
          .then(data => {
            setAboutData(data);
            setTeamMembers(data.our_team || []);
            setAvatarFiles(data.our_team.map(() => null));
          });
      } else {
        toast.error(result.error || "Error updating about data");
      }
    } catch (error) {
      toast.error("Error updating about data");
      console.error("Error:", error);
    }
  };

  if (!aboutData) return <p>Loading...</p>;

  return (
    <div className="container mx-auto p-8 bg-slate-700 text-white rounded-lg shadow-lg">
      <ToastContainer />
      <h1 className="text-4xl font-bold mb-8">Edit About Us</h1>
      <div className="my-8">
        <label className="block text-lg font-medium">Title</label>
        <input
          type="text"
          value={aboutData.title}
          onChange={(e) => handleInputChange('title', e.target.value)}
          className="w-full p-2 bg-gray-800 rounded-md text-white border border-gray-600"
        />
      </div>
      <div className="my-8">
        <label className="block text-lg font-medium">Image</label>
        <img src={aboutData.image_url} alt="Company" className="my-4 w-full h-auto object-cover" />
        <input type="file" onChange={(e) => setImageFile(e.target.files?.[0] || null)} className="w-full p-2 bg-gray-800 rounded-md text-white border border-gray-600" />
      </div>
      <div className="my-8">
        <label className="block text-lg font-medium">Description</label>
        <ReactQuill
          value={aboutData.description}
          onChange={(value) => handleInputChange('description', value)}
          className="bg-slate-100 text-slate-800 rounded-md"
          theme="snow"
        />
      </div>
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Our Team</h2>
        <div className="grid grid-cols-2 gap-4">
          {teamMembers.map((member, index) => (
            <div key={index} className="border p-4 rounded-lg shadow-md bg-slate-800 mb-4 relative">
              <FaTrash
                className="w-6 h-6 text-white absolute top-2 right-2 cursor-pointer"
                onClick={() => handleRemoveTeamMember(index)}
              />
              <input
                type="text"
                value={member.name}
                onChange={(e) => handleTeamMemberChange(index, 'name', e.target.value)}
                placeholder="Name"
                className="w-full p-2 mb-4 bg-gray-700 rounded-md text-white border border-gray-600"
              />
              <input
                type="text"
                value={member.position}
                onChange={(e) => handleTeamMemberChange(index, 'position', e.target.value)}
                placeholder="Position"
                className="w-full p-2 mb-4 bg-gray-700 rounded-md text-white border border-gray-600"
              />
              <textarea
                value={member.biography}
                onChange={(e) => handleTeamMemberChange(index, 'biography', e.target.value)}
                placeholder="Biography"
                className="w-full p-2 mb-4 bg-gray-700 rounded-md text-white border border-gray-600"
              />
              <input
                type="email"
                value={member.email}
                onChange={(e) => handleTeamMemberChange(index, 'email', e.target.value)}
                placeholder="Email"
                className="w-full p-2 mb-4 bg-gray-700 rounded-md text-white border border-gray-600"
              />
              <input
                type="text"
                value={member.socialLinks}
                onChange={(e) => handleTeamMemberChange(index, 'socialLinks', e.target.value)}
                placeholder="Social Links"
                className="w-full p-2 mb-4 bg-gray-700 rounded-md text-white border border-gray-600"
              />
              <input
                type="text"
                value={member.phone}
                onChange={(e) => handleTeamMemberChange(index, 'phone', e.target.value)}
                placeholder="Phone"
                className="w-full p-2 mb-4 bg-gray-700 rounded-md text-white border border-gray-600"
              />
              <input
                type="file"
                onChange={(e) => handleTeamMemberAvatarChange(index, e.target.files?.[0] || null)}
                className="w-full p-2 bg-gray-700 rounded-md text-white border border-gray-600"
              />
              {member.avatarImageUrl && (
                <img src={member.avatarImageUrl} alt={member.name} className="mt-4 w-24 h-24 object-cover rounded-full" />
              )}
            </div>
          ))}
        </div>
        <button onClick={handleAddTeamMember} className="w-full p-2 bg-blue-600 rounded-md text-white hover:bg-blue-500 mt-4">
          Add Team Member
        </button>
      </section>
      <button onClick={handleSave} className="w-full p-2 bg-green-600 rounded-md text-white hover:bg-green-500 mt-4">
        Save
      </button>
    </div>
  );
};

export default About;
