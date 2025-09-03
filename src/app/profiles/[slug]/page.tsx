'use client';

import { useEffect, useState } from "react";
import Link from "next/link";

import UserProfileCover from "@/components/UserProfileCover";
import UserInfoCard from "@/components/UserInfoCard";
import AboutSection from "@/components/AboutSection";
import IntroVideo from "@/components/IntroVideo";
import SimilarProfessionals from "@/components/SimilarProfessionals";

interface User {
  phone?: string;
  id: number;
  name: string;
  profession?: string;
  bio?: string;
  profile_image_url?: string;
  cover_image_url?: string;
  youtube_url?: string;
  slug?: string;

  // New address fields
  province?: string;
  district?: string;
  municipality?: string;
  ward_number?: number;
}


interface Props {
  params: { slug: string };
}

export default function UserProfilePage({ params }: Props) {
  const { slug } = params;

  const [user, setUser] = useState<User | null>(null);
  const [similarUsers, setSimilarUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showContactForm, setShowContactForm] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactStatus, setContactStatus] = useState<string | null>(null);
  const [views, setViews] = useState<number>(0);

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // check localStorage for token
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  // Fetch user and increment views
  useEffect(() => {
    if (!slug) {
      setError("Invalid profile URL");
      setLoading(false);
      return;
    }
  
    async function fetchUser() {
      try {
        const res = await fetch(`/api/get-user-by-slug/${slug}`);
        if (!res.ok) {
          setError("User not found");
          setUser(null);
          setLoading(false);
          return;
        }
  
        const data: User = await res.json();
        setUser(data);
  
        if (data.profession) fetchSimilarUsers(data.profession, data.id);
  
        // Increment views using ID
        if (data.id) incrementViews(data.id);
      } catch {
        setError("Error fetching user data");
      } finally {
        setLoading(false);
      }
    }
  
    async function fetchSimilarUsers(profession: string, excludeId: number) {
      try {
        const res = await fetch(
          `/api/get-users-by-profession?profession=${encodeURIComponent(profession)}`
        );
        if (res.ok) {
          const users: User[] = await res.json();
          setSimilarUsers(users.filter((u) => u.id !== excludeId));
        }
      } catch (err) {
        console.error(err);
      }
    }
  
    async function incrementViews(userId: number) {
      try {
        const res = await fetch(`/api/professionals/${userId}/increment-views`, {
          method: "POST",
        });
        if (res.ok) {
          const data = await res.json();
          setViews(data.views || 0);
        }
      } catch (err) {
        console.error("Failed to increment views:", err);
      }
    }
  
    fetchUser();
  }, [slug]);
  

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );

  if (error || !user)
    return (
      <div className="min-h-screen flex items-center justify-center text-center">
        <div>
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold mb-2">{error || "User Not Found"}</h1>
          <p className="text-gray-600 mb-6">
            This profile does not exist or has been removed.
          </p>
          <Link
            href="/profiles"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Professionals
          </Link>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <UserProfileCover
        coverUrl={user.cover_image_url}
        profileUrl={user.profile_image_url}
        name={user.name}
      />

      <div className="max-w-6xl mx-auto px-6 mt-20 grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        <div className="space-y-6">
          {user.slug && (
            <UserInfoCard
            name={user.name}
            profession={user.profession}
            phone={user.phone}
            province={user.province}
            district={user.district}
            municipality={user.municipality}
            wardNumber={user.ward_number}
            showContactForm={showContactForm}
            setShowContactForm={setShowContactForm}
            isLoggedIn={isLoggedIn}
            userSlug={user.slug}
            senderName={senderName}
            setSenderName={setSenderName}
            senderEmail={senderEmail}
            setSenderEmail={setSenderEmail}
            message={contactMessage}
            setMessage={setContactMessage}
            contactStatus={contactStatus}
            setContactStatus={setContactStatus}
            views={views}
          />
          
          )}
        </div>

        <div className="space-y-6 lg:col-span-2">
          <AboutSection bio={user.bio} />
          <IntroVideo youtubeUrl={user.youtube_url} />
          <SimilarProfessionals users={similarUsers} />
        </div>
      </div>
    </div>
  );
}
