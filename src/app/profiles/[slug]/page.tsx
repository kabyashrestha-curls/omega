'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import { FiMail, FiPhone, FiUser, FiArrowLeft } from 'react-icons/fi';

interface User {
    id: number;
    name: string;
    email: string;
    phone?: string;
    profession?: string;
    bio?: string;
    profile_image_url?: string;
}

export default function UserProfilePage() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const params = useParams();
    const router = useRouter();
    const userId = params?.slug;

    useEffect(() => {
        const fetchUser = async () => {
            if (!userId) return;

            try {
                setLoading(true);
                setError(null);

                const response = await axios.get(`/api/get-user-by-id/${userId}`);
                setUser(response.data);
            } catch (error: any) {
                console.error('Error fetching user:', error);
                if (error.response?.status === 404) {
                    setError('User not found');
                } else {
                    setError('Failed to load user profile');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [userId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading profile...</p>
                </div>
            </div>
        );
    }

    if (error || !user) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl text-gray-400 mb-4">🚫</div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Profile Not Found</h2>
                    <p className="text-gray-600 mb-6">{error || 'The user profile you are looking for does not exist.'}</p>
                    <button
                        onClick={() => router.back()}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
                    >
                        <FiArrowLeft size={16} />
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-4xl mx-auto px-4">
                {/* Back Button */}
                <button
                    onClick={() => router.back()}
                    className="mb-6 text-gray-600 hover:text-gray-800 inline-flex items-center gap-2 transition-colors"
                >
                    <FiArrowLeft size={16} />
                    Back to Profiles
                </button>

                {/* Profile Card */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    {/* Header Section */}
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-32"></div>

                    {/* Profile Info Section */}
                    <div className="relative px-6 pb-6">
                        {/* Profile Image */}
                        <div className="absolute -top-16 left-6">
                            <img
                                src={user.profile_image_url || '/uploads/user_nopic.jpg'}
                                alt={user.name}
                                className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-lg"
                            />
                        </div>

                        {/* User Details */}
                        <div className="pt-20">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{user.name}</h1>
                                    {user.profession && (
                                        <div className="flex items-center gap-2 mb-4">
                                            <FiUser className="text-gray-500" size={16} />
                                            <span className="text-lg text-gray-700 font-medium">{user.profession}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Bio Section */}
                            {user.bio && (
                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">About</h3>
                                    <p className="text-gray-700 leading-relaxed">{user.bio}</p>
                                </div>
                            )}

                            {/* Contact Information */}
                            <div className="border-t pt-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* Email */}
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                        <FiMail className="text-blue-600" size={20} />
                                        <div>
                                            <p className="text-sm text-gray-500">Email</p>
                                            <a
                                                href={`mailto:${user.email}`}
                                                className="text-gray-900 hover:text-blue-600 transition-colors"
                                            >
                                                {user.email}
                                            </a>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    {user.phone && (
                                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                            <FiPhone className="text-green-600" size={20} />
                                            <div>
                                                <p className="text-sm text-gray-500">Phone</p>
                                                <a
                                                    href={`tel:${user.phone}`}
                                                    className="text-gray-900 hover:text-green-600 transition-colors"
                                                >
                                                    {user.phone}
                                                </a>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
