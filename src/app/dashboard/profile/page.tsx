"use client"
import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { FaPen } from 'react-icons/fa'; // Import pencil icon
import { useRouter } from 'next/navigation';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface User {
  profile_image_url: string | undefined;
  id: number;
  email: string;
  name: string;
  profilePictureUrl?: string;
  phone?: string; // 
  profession?: string;
}

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profilePicture, setProfilePicture] = useState<File | null>(null);
  const [loading, setLoading] = useState(true); // General loading state
  const [updatingImage, setUpdatingImage] = useState(false); // Track image upload status
  const [profileImagePreview, setProfileImagePreview] = useState<string | null>(null); // Preview state for the selected image
  const [isFormSubmitting, setIsFormSubmitting] = useState(false); // Track form submission state
  const fileInputRef = useRef<HTMLInputElement | null>(null); // Reference to file input
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [profession, setProfession] = useState('');



  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
    
      if (!token) {
        toast.error('User is not authenticated');
        setLoading(false);
        return;
      }
    
      try {
        console.log('Sending request to fetch user data...'); // Debugging line
        const response = await axios.get('/api/get-user', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        console.log('API Response:', response); // Debugging line
    
        if (response.status === 200) {
          const userData = response.data;
          console.log('Fetched user data:', userData); // Debugging line
          setUser(userData);
          setEmail(userData.email);
          setName(userData.name);
          setPhone(userData.phone || '');
          setProfession(userData.profession || '');

          // Set initial profile image preview
          if (userData.profile_image_url) {
            setProfileImagePreview(userData.profile_image_url);
          }
        } else {
          toast.error('Failed to fetch user data');
        }
      } catch (error) {
        console.error('Error fetching user data:', error); // Debugging line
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

      // Generate the image preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImagePreview(reader.result as string); // Set preview image as base64 string
      };
      if (file) {
        reader.readAsDataURL(file); // Create image preview for file
      }

      console.log('Selected file:', file); // Debugging line
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    console.log('Submitting form with data:', {
      email,
      name,
      currentPassword,
      newPassword,
      confirmPassword,
      profilePicture,
    }); // Debugging line

    if (newPassword && newPassword !== confirmPassword) {
      toast.error('New password and confirm password do not match');
      return;
    }
  
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('User is not authenticated');
      return;
    }

    const updateData: { email?: string; name?: string; phone?: string; currentPassword?: string; newPassword?: string; profession?:string; } = {};
    if (email !== user?.email) updateData.email = email;
    if (name !== user?.name) updateData.name = name;
    if (phone !== user?.phone) updateData.phone = phone;
    if (profession !== user?.profession) updateData.profession = profession;

    if (newPassword) {
      updateData.currentPassword = currentPassword;
      updateData.newPassword = newPassword;
    }
    

    try {
      const headers = { 'Authorization': `Bearer ${token}` };
      const formData = new FormData();

      Object.entries(updateData).forEach(([key, value]) => {
        if (value) formData.append(key, value);
      });

      if (profilePicture) {
        formData.append('profilePicture', profilePicture);
        console.log('Appending profile picture to form data'); // Debugging line
      }

      setIsFormSubmitting(true); // Set form submitting state to true

      const response = await axios.put('/api/update-profile', formData, {
        headers,
      });

      console.log('Update response:', response); // Debugging line

      if (response.status === 200) {
        toast.success('Profile updated successfully');
        if (response.data.profilePictureUrl) {
          setUser((prevUser) => prevUser && { ...prevUser, profilePictureUrl: response.data.profilePictureUrl });
        }
      } else {
        toast.error('Failed to update profile');
      }
    } catch (error) {
      console.error('Error updating profile:', error); // Debugging line
      toast.error('Failed to update profile');
    } finally {
      setIsFormSubmitting(false); // Reset the form submitting state
    }
  };

  const handleIconClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click(); // Trigger file input dialog on pencil icon click
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-4 mb-4 p-4 bg-gray-900 rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold text-white mb-4">Edit Profile</h1>
      
      {/* Profile Image with Pencil Icon */}
      <div className="relative w-24 h-24 rounded-full mb-4">
        {/* Loading State for Image */}
        {updatingImage ? (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-700 bg-opacity-50 rounded-full">
            <span className="text-white text-sm">Updating...</span>
          </div>
        ) : null}
        <img
          src={profileImagePreview || '/uploads/user_nopic.jpg'} // Show preview or fallback image if no preview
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

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 space-y-4 md:space-y-0">
        <div className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-gray-300">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border border-gray-600 rounded-lg bg-gray-800 text-white"
              disabled={isFormSubmitting} // Disable fields during form submission
            />
          </div>
          <div>
            <label htmlFor="name" className="block text-gray-300">Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border border-gray-600 rounded-lg bg-gray-800 text-white"
              disabled={isFormSubmitting} // Disable fields during form submission
            />
          </div>
          <div>
  <label htmlFor="phone" className="block text-gray-300">Phone Number</label>
  <input
    type="text"
    id="phone"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    className="w-full p-2 border border-gray-600 rounded-lg bg-gray-800 text-white"
    disabled={isFormSubmitting} // Disable fields during form submission
  />
</div>

<div>
  <label htmlFor="profession" className="block text-gray-300">Profession</label>
  <select
    id="profession"
    value={profession}
    onChange={(e) => setProfession(e.target.value)}
    className="w-full p-2 border border-gray-600 rounded-lg bg-gray-800 text-white"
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


        </div>
        <div className="space-y-4">
          <div>
            <label htmlFor="current-password" className="block text-gray-300">Current Password</label>
            <input
              type="password"
              id="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full p-2 border border-gray-600 rounded-lg bg-gray-800 text-white"
              disabled={isFormSubmitting} // Disable fields during form submission
            />
          </div>
          <div>
            <label htmlFor="new-password" className="block text-gray-300">New Password</label>
            <input
              type="password"
              id="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full p-2 border border-gray-600 rounded-lg bg-gray-800 text-white"
              disabled={isFormSubmitting} // Disable fields during form submission
            />
          </div>
          <div>
            <label htmlFor="confirm-password" className="block text-gray-300">Confirm Password</label>
            <input
              type="password"
              id="confirm-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-2 border border-gray-600 rounded-lg bg-gray-800 text-white"
              disabled={isFormSubmitting} // Disable fields during form submission
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          disabled={isFormSubmitting}
        >
          {isFormSubmitting ? 'Updating...' : 'Save Changes'}
        </button>
      </form>

      {/* Toast Notifications */}
      <ToastContainer />
    </div>
  );
};

export default Profile;
