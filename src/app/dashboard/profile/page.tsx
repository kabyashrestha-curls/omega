"use client";
import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { FaPen } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface User {
  profile_image_url: string | undefined;
  id: number;
  email: string;
  name: string;
  profilePictureUrl?: string;
  phone?: string;
  profession?: string;
  bio?: string;
}

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [profession, setProfession] = useState('');
  const [bio, setBio] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profilePicture, setProfilePicture] = useState<File | null>(null);
  const [profileImagePreview, setProfileImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const [updatingImage, setUpdatingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [activeTab, setActiveTab] = useState<'profile' | 'password'>('profile');
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('User is not authenticated');
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get('/api/get-user', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.status === 200) {
          const userData = response.data;
          setUser(userData);
          setEmail(userData.email);
          setName(userData.name);
          setPhone(userData.phone || '');
          setProfession(userData.profession || '');
          setBio(userData.bio || '');
          if (userData.profile_image_url) {
            setProfileImagePreview(userData.profile_image_url);
          }
        } else {
          toast.error('Failed to fetch user data');
        }
      } catch (error) {
        toast.error('Failed to fetch user data');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      setProfilePicture(file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImagePreview(reader.result as string);
      };
      if (file) {
        reader.readAsDataURL(file);
      }
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (newPassword && newPassword !== confirmPassword) {
      toast.error('New password and confirm password do not match');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('User is not authenticated');
      return;
    }

    const updateData: {
      email?: string;
      name?: string;
      phone?: string;
      currentPassword?: string;
      newPassword?: string;
      profession?: string;
      bio?: string;
    } = {};

    if (email !== user?.email) updateData.email = email;
    if (name !== user?.name) updateData.name = name;
    if (phone !== user?.phone) updateData.phone = phone;
    if (profession !== user?.profession) updateData.profession = profession;
    if (bio !== user?.bio) updateData.bio = bio;

    if (newPassword) {
      updateData.currentPassword = currentPassword;
      updateData.newPassword = newPassword;
    }

    try {
      const headers = { Authorization: `Bearer ${token}` };
      const formData = new FormData();

      Object.entries(updateData).forEach(([key, value]) => {
        if (value) formData.append(key, value);
      });

      if (profilePicture) {
        formData.append('profilePicture', profilePicture);
      }

      setIsFormSubmitting(true);

      const response = await axios.put('/api/update-profile', formData, {
        headers,
      });

      if (response.status === 200) {
        toast.success('Profile updated successfully');
      } else {
        toast.error('Failed to update profile');
      }
    } catch (error: any) {
  if (error.response?.data?.error === 'Current password is incorrect') {
    toast.error('Current password does not match');
  } else if (error.response?.data?.error) {
    toast.error(error.response.data.error);
  } else {
    toast.error('Failed to update profile');
  }
} finally {
  setIsFormSubmitting(false);
}

  };

  const handleIconClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div className="max-w-full p-6 pt-6 bg-slate-200 ">
      <h1 className="text-2xl font-bold text-slate-700 mb-4">Edit Profile</h1>

      {/* Tabs */}
      <div className="flex mb-4 space-x-2">
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2 rounded-t-lg ${
            activeTab === 'profile' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300'
          }`}
        >
          Profile Info
        </button>
        <button
          onClick={() => setActiveTab('password')}
          className={`px-4 py-2 rounded-t-lg ${
            activeTab === 'password' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300'
          }`}
        >
          Change Password
        </button>
      </div>

      {/* Profile Image */}
      <div className="relative w-24 h-24 rounded-full mb-4">
        {updatingImage && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-700 bg-opacity-50 rounded-full">
            <span className="text-white text-sm">Updating...</span>
          </div>
        )}
        <img
          src={profileImagePreview || '/uploads/user_nopic.jpg'}
          alt="Profile Picture"
          className="w-24 h-24 rounded-full object-cover"
        />
        <label
          htmlFor="profile-picture"
          className="absolute bottom-0 right-0 p-2 bg-gray-800 rounded-full cursor-pointer"
          onClick={handleIconClick}
        >
          <FaPen className="text-white" />
        </label>
      </div>

      <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" />

      {/* Form */}
      <form onSubmit={handleSubmit}>
        {/* Inside the Profile Info tab */}
{activeTab === 'profile' && (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div>
      <label htmlFor="email" className="block text-slate-600">Email</label>
      <input
        type="email"
        id="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full p-2 border border-gray-600 rounded-lg bg-slate-700 text-white"
        disabled={isFormSubmitting}
      />
    </div>
    <div>
      <label htmlFor="name" className="block text-slate-600">Name</label>
      <input
        type="text"
        id="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 border border-gray-600 rounded-lg bg-slate-700 text-white"
        disabled={isFormSubmitting}
      />
    </div>
    <div>
      <label htmlFor="phone" className="block text-slate-600">Phone Number</label>
      <input
        type="text"
        id="phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="w-full p-2 border border-gray-600 rounded-lg bg-slate-700 text-white"
        disabled={isFormSubmitting}
      />
    </div>
    <div>
      <label htmlFor="profession" className="block text-slate-600">Profession</label>
      <select
        id="profession"
        value={profession}
        onChange={(e) => setProfession(e.target.value)}
        className="w-full p-2 border border-gray-600 rounded-lg bg-slate-700 text-white"
        disabled={isFormSubmitting}
      >
        <option value="">Select Profession</option>
        <option value="Agent">Agent</option>
        <option value="Amin">Amin</option>
        <option value="Engineer">Engineer</option>
        <option value="Electrician">Electrician</option>
        <option value="Plumber">Plumber</option>
        <option value="Painter">Painter</option>
        <option value="Carpenter">Carpenter</option>
        <option value="Mason">Mason</option>
        <option value="Welder">Welder</option>
        <option value="Loader">Loader</option>
        <option value="Driver">Driver</option>
        <option value="Others">Others</option>
      </select>
    </div>

    {/* Bio spans both columns */}
    <div className="md:col-span-2">
      <label htmlFor="bio" className="block text-slate-600">Bio</label>
      <textarea
        id="bio"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        rows={6}
        placeholder="Write something about yourself 😊"
        className="w-full p-2 border border-gray-600 rounded-lg bg-slate-700 text-white"
        disabled={isFormSubmitting}
      />
    </div>
  </div>
)}


        {activeTab === 'password' && (
          <div className="space-y-4">
            <div>
              <label htmlFor="current-password" className="block text-slate-600">Current Password</label>
              <input
                type="password"
                id="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full p-2 border border-gray-600 rounded-lg bg-slate-700 text-white"
                disabled={isFormSubmitting}
              />
            </div>
            <div>
              <label htmlFor="new-password" className="block text-slate-600">New Password</label>
              <input
                type="password"
                id="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full p-2 border border-gray-600 rounded-lg bg-slate-700 text-white"
                disabled={isFormSubmitting}
              />
            </div>
            <div>
              <label htmlFor="confirm-password" className="block text-slate-600">Confirm Password</label>
              <input
                type="password"
                id="confirm-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full p-2 border border-gray-600 rounded-lg bg-slate-700 text-white"
                disabled={isFormSubmitting}
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          className="w-full mt-6 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          disabled={isFormSubmitting}
        >
          {isFormSubmitting ? 'Updating...' : 'Save Changes'}
        </button>
      </form>

      <ToastContainer />
    </div>
  );
};

export default Profile;
