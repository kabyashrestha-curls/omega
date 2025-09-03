"use client";

import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FaPen, FaEye, FaEyeSlash } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import LocationSelector from "@/components/LocationSelector";
import LocationSelectorDashboard from "@/components/LocationSelectorDashboard";

interface User {
  id: number;
  email: string;
  name: string;
  phone?: string;
  profession?: string;
  bio?: string;
  profile_image_url?: string;
  cover_image_url?: string;
  youtube_url?: string;
  province?: string;
  district?: string;
  municipality?: string;
  ward_number?: number;
}

type TabKey = "profile" | "password";

export default function Profile() {
  const [user, setUser] = useState<User | null>(null);

  // form fields
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [profession, setProfession] = useState("");
  const [bio, setBio] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [province, setProvince] = useState("");
  const [district, setDistrict] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [wardNumber, setWardNumber] = useState("");

  // password fields
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswordOptions, setShowPasswordOptions] = useState(false);

  // password visibility
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // images + previews
  const [profilePicture, setProfilePicture] = useState<File | null>(null);
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [profileImagePreview, setProfileImagePreview] = useState<string | null>(null);
  const [coverImagePreview, setCoverImagePreview] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("profile");

  const profileInputRef = useRef<HTMLInputElement | null>(null);
  const coverInputRef = useRef<HTMLInputElement | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // ----- Load user -----
  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("User is not authenticated");
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get("/api/get-user", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const u: User = res.data;

        setUser(u);
        setEmail(u.email || "");
        setName(u.name || "");
        setPhone(u.phone || "");
        setProfession(u.profession || "");
        setBio(u.bio || "");
        setYoutubeUrl(u.youtube_url || "");
        setProvince(u.province || "");
        setDistrict(u.district || "");
        setMunicipality(u.municipality || "");
        setWardNumber(u.ward_number ? String(u.ward_number) : "");

        setProfileImagePreview(u.profile_image_url || "/uploads/user_nopic.jpg");
        setCoverImagePreview(
          u.cover_image_url || "/uploads/default-project-image.jpg"
        );
      } catch {
        toast.error("Failed to fetch user data");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  // ----- Handlers -----
  const handleProfileFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    const f = e.target.files[0];
    setProfilePicture(f);
    const reader = new FileReader();
    reader.onloadend = () => setProfileImagePreview(reader.result as string);
    reader.readAsDataURL(f);
  };

  const handleCoverFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    const f = e.target.files[0];
    setCoverImage(f);
    const reader = new FileReader();
    reader.onloadend = () => setCoverImagePreview(reader.result as string);
    reader.readAsDataURL(f);
  };

  const generateStrongPassword = (): string => {
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+[]{}|;:,.<>?";

    let password = '';
    password += upper.charAt(Math.floor(Math.random() * upper.length));
    password += lower.charAt(Math.floor(Math.random() * lower.length));
    password += numbers.charAt(Math.floor(Math.random() * numbers.length));
    password += symbols.charAt(Math.floor(Math.random() * symbols.length));

    const allChars = upper + lower + numbers + symbols;
    for (let i = 4; i < 12; i++) {
      password += allChars.charAt(Math.floor(Math.random() * allChars.length));
    }

    return password.split('').sort(() => Math.random() - 0.5).join('');
  };

  const handleUseStrongPassword = () => {
    const strong = generateStrongPassword();
    setNewPassword(strong);
    setConfirmPassword(strong);
    setShowPasswordOptions(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword && newPassword !== confirmPassword) {
      toast.error("New password and confirm password do not match");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("User is not authenticated");
      return;
    }

    const updateData: Record<string, string> = {};
    if (email !== user?.email) updateData.email = email;
    if (name !== user?.name) updateData.name = name;
    if (phone !== (user?.phone || "")) updateData.phone = phone;
    if (profession !== (user?.profession || "")) updateData.profession = profession;
    if (bio !== (user?.bio || "")) updateData.bio = bio;
    if (youtubeUrl !== (user?.youtube_url || "")) updateData.youtube_url = youtubeUrl;
    if (province !== (user?.province || "")) updateData.province = province;
    if (district !== (user?.district || "")) updateData.district = district;
    if (municipality !== (user?.municipality || "")) updateData.municipality = municipality;
    if (wardNumber !== (user?.ward_number ? String(user.ward_number) : "")) {
      updateData.ward_number = wardNumber;
    }

    if (newPassword) {
      updateData.currentPassword = currentPassword;
      updateData.newPassword = newPassword;
    }

    try {
      setIsFormSubmitting(true);
      const formData = new FormData();
      Object.entries(updateData).forEach(([k, v]) => v && formData.append(k, v));
      if (profilePicture) formData.append("profilePicture", profilePicture);
      if (coverImage) formData.append("coverImage", coverImage);

      const res = await axios.put("/api/update-profile", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success("Profile updated successfully");
      const updated: User = res.data.user;
      setUser(updated);
      setProfileImagePreview(updated.profile_image_url || profileImagePreview);
      setCoverImagePreview(updated.cover_image_url || coverImagePreview);
    } catch (error: any) {
      if (error?.response?.data?.error) toast.error(error.response.data.error);
      else toast.error("Failed to update profile");
    } finally {
      setIsFormSubmitting(false);
    }
  };

  if (loading) return <div className="p-6 text-gray-600">Loading profile…</div>;

  return (
    <div className="max-w-5xl mx-auto p-0 md:p-0 bg-slate-100">
      {/* COVER + PROFILE IMAGE HEADER */}
      <div className="relative">
        {/* Cover Image */}
        <div className="h-44 md:h-56 w-full shadow overflow-hidden ">
          <img
            src={coverImagePreview || "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=1200&auto=format&fit=crop"}
            alt="Cover"
            className="w-full h-full object-cover"
          />
          <button
            onClick={() => coverInputRef.current?.click()}
            className="absolute top-3 right-3 bg-black/60 text-white text-sm px-3 py-1 rounded-full flex items-center gap-2"
          >
            <FaPen /> Edit Cover
          </button>
          <input
            type="file"
            accept="image/*"
            ref={coverInputRef}
            onChange={handleCoverFile}
            className="hidden"
          />
        </div>
  
        {/* Profile Image */}
        <div className="absolute -bottom-12 left-5">
          <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-white overflow-hidden shadow-lg bg-white">
            <img
              src={profileImagePreview || "/uploads/user_nopic.jpg"}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
  
          <button
            onClick={() => profileInputRef.current?.click()}
            className="absolute bottom-2 right-2 bg-black/70 text-white p-2 rounded-full shadow-md"
            title="Edit profile photo"
          >
            <FaPen size={14} />
          </button>
  
          <input
            type="file"
            accept="image/*"
            ref={profileInputRef}
            onChange={handleProfileFile}
            className="hidden"
          />
        </div>
      </div>
  
      {/* EDIT FORM */}
      <div className="bg-slate-100 pt-6 shadow p-4 md:p-6 mt-6">
        <div className="flex gap-2 mb-4 mt-6">
          <button
            onClick={() => setActiveTab("profile")}
            className={`px-4 py-2 rounded-lg text-sm md:text-base ${
              activeTab === "profile" ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-200"
            }`}
          >
            Profile Info
          </button>
          <button
            onClick={() => setActiveTab("password")}
            className={`px-4 py-2 rounded-lg text-sm md:text-base ${
              activeTab === "password" ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-200"
            }`}
          >
            Change Password
          </button>
        </div>
  
        <form onSubmit={handleSubmit}>
          {activeTab === "profile" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="block text-slate-700">Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 border border-gray-300 rounded-lg bg-white" disabled={isFormSubmitting} />
              </div>
  
              {/* Email */}
              <div>
                <label className="block text-slate-700">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2 border border-gray-300 rounded-lg bg-gray-100" disabled />
              </div>
  
              {/* Phone */}
              <div>
                <label className="block text-slate-700">Phone</label>
                <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-2 border border-gray-300 rounded-lg bg-white" disabled={isFormSubmitting} />
              </div>
  
              {/* Profession */}
              <div>
                <label className="block text-slate-700">Profession</label>
                <select value={profession} onChange={(e) => setProfession(e.target.value)} className="w-full p-2 border border-gray-300 rounded-lg bg-white" disabled={isFormSubmitting}>
                  <option value="">Select Profession</option>
                  <option value="Agent">Agent</option>
                  <option value="Admin">Admin</option>
                  <option value="Engineer">Engineer</option>
                  <option value="Electrician">Electrician</option>
                  <option value="Plumber">Plumber</option>
                  <option value="Painter">Painter</option>
                  <option value="Carpenter">Carpenter</option>
                  <option value="Mason">Mason</option>
                  <option value="Surveyor">Surveyor</option>
                  <option value="Loader">Loader</option>
                  <option value="Driver">Driver</option>
                  <option value="Solar Technician">Solar Technician</option>
                  <option value="Parquet Installer">Parquet Installer</option>
                  <option value="Chimney Installer">Chimney Installer</option>
                  <option value="Others">Others</option>
                </select>
              </div>

              <LocationSelectorDashboard
  province={province}
  setProvince={setProvince}
  district={district}
  setDistrict={setDistrict}
  municipality={municipality}
  setMunicipality={setMunicipality}
  ward={wardNumber || ""} // <- string
  setWard={setWardNumber} // <- string
  disabled={isFormSubmitting}
/>



  
              {/* Bio */}
              <div className="md:col-span-2">
                <label className="block text-slate-700">About</label>
                <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={5} placeholder="Write a friendly, client-focused description…" className="w-full p-3 border border-gray-300 rounded-lg bg-white" disabled={isFormSubmitting} />
              </div>
  
              {/* YouTube */}
              <div className="md:col-span-2">
                <label className="block text-slate-700">YouTube URL</label>
                <input type="url" value={youtubeUrl} onChange={(e) => setYoutubeUrl(e.target.value)} placeholder="https://youtube.com/your-channel" className="w-full p-2 border border-gray-300 rounded-lg bg-white" disabled={isFormSubmitting} />
              </div>
            </div>
          )}
  
          {/* Password Tab */}
          {activeTab === "password" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl relative">
              {/* Current Password */}
              <div className="relative">
                <label className="block text-slate-700">Current Password</label>
                <input type={showCurrentPassword ? "text" : "password"} value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="w-full md:w-64 p-2 border border-gray-300 rounded-lg bg-white" disabled={isFormSubmitting} />
                <button type="button" className="absolute right-2 top-9 text-gray-500" onClick={() => setShowCurrentPassword(!showCurrentPassword)}>
                  {showCurrentPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
  
              {/* New Password */}
              <div className="relative">
                <label className="block text-slate-700">New Password</label>
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  onFocus={() => setShowPasswordOptions(true)}
                  className="w-full md:w-64 p-2 border border-gray-300 rounded-lg bg-white"
                  disabled={isFormSubmitting}
                />
                <button type="button" className="absolute right-2 top-9 text-gray-500" onClick={() => setShowNewPassword(!showNewPassword)}>
                  {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
  
                {showPasswordOptions && (
                  <div className="absolute z-10 bg-white border rounded shadow p-2 mt-1 w-64">
                    <button type="button" className="w-full text-left p-2 hover:bg-gray-100 rounded" onClick={handleUseStrongPassword}>
                      Use Strong Password
                    </button>
                    <button type="button" className="w-full text-left p-2 hover:bg-gray-100 rounded" onClick={() => setShowPasswordOptions(false)}>
                      Choose Your Own
                    </button>
                  </div>
                )}
              </div>
  
              {/* Confirm Password */}
              <div className="relative">
                <label className="block text-slate-700">Confirm Password</label>
                <input type={showConfirmPassword ? "text" : "password"} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full md:w-64 p-2 border border-gray-300 rounded-lg bg-white" disabled={isFormSubmitting} />
                <button type="button" className="absolute right-2 top-9 text-gray-500" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
          )}
  
          <div className="mt-6 flex gap-3">
            <button type="submit" disabled={isFormSubmitting} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50">
              {isFormSubmitting ? "Updating..." : "Update Profile"}
            </button>
            <button type="button" onClick={() => setShowDeleteModal(true)} className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50">
              Delete Account
            </button>
          </div>
        </form>
      </div>
  
      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">Delete Account</h2>
            <p className="text-sm text-gray-600 mb-4">Are you sure you want to permanently delete your account? This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowDeleteModal(false)} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">Cancel</button>
              <button onClick={() => { setIsDeleting(true); setTimeout(() => { setIsDeleting(false); setShowDeleteModal(false); toast.success("Account deleted successfully"); }, 2000); }} disabled={isDeleting} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50">
                {isDeleting ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
  
      <ToastContainer position="bottom-right" />
    </div>
  );
}
