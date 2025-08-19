'use client';

import { useEffect, useState } from "react";
import {
    PhoneIcon,
    EnvelopeIcon,
    BriefcaseIcon,
    PaperAirplaneIcon,
    UsersIcon
} from "@heroicons/react/24/solid";
import Link from "next/link";
import { extractIdFromSlug, createUserSlug } from '@/utils/slugUtils';

interface User {
    id: number;
    name: string;
    profession?: string;
    bio?: string;
    profile_image_url?: string;
    ktmcoins?: number;
    email?: string;
    phone?: string;
}

interface Props {
    params: { slug: string };
}

interface SimilarUser {
    id: number;
    name: string;
    profession?: string;
    profile_image_url?: string;
}

export default function UserProfileClient({ params }: Props) {
    const { slug } = params;
    const userId = extractIdFromSlug(slug);

    const [user, setUser] = useState<User | null>(null);
    const [similarUsers, setSimilarUsers] = useState<SimilarUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Contact form state
    const [senderName, setSenderName] = useState("");
    const [senderEmail, setSenderEmail] = useState("");
    const [contactMessage, setContactMessage] = useState("");
    const [contactStatus, setContactStatus] = useState<string | null>(null);

    useEffect(() => {
        setIsLoggedIn(!!localStorage.getItem("token"));
    }, []);

    useEffect(() => {
        if (!userId) {
            setError("Invalid profile URL");
            setLoading(false);
            return;
        }

        async function fetchUser() {
            try {
                const res = await fetch(`/api/get-user-by-id/${userId}`);

                if (!res.ok) {
                    if (res.status === 404) setError("User not found");
                    else setError("Failed to fetch user data");
                    setUser(null);
                    setLoading(false);
                    return;
                }

                const data = await res.json();
                setUser(data);
                setError(null);

                if (data.profession) {
                    fetchSimilarUsers(data.profession, data.id);
                }
            } catch {
                setError("Error fetching user data");
                setUser(null);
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
                    const users: SimilarUser[] = await res.json();
                    setSimilarUsers(users.filter((u) => u.id !== excludeId));
                }
            } catch (err) {
                console.error("Failed to fetch similar users", err);
            }
        }

        fetchUser();
    }, [userId]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!senderName.trim() || !senderEmail.trim() || !contactMessage.trim()) {
            setContactStatus("Please fill in all fields");
            return;
        }

        try {
            const response = await fetch("/api/send-contact-message", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    recipientId: user?.id,
                    senderName: senderName.trim(),
                    senderEmail: senderEmail.trim(),
                    message: contactMessage.trim(),
                }),
            });

            if (response.ok) {
                setContactStatus("Message sent successfully!");
                setSenderName("");
                setSenderEmail("");
                setContactMessage("");
            } else {
                setContactStatus("Failed to send message. Please try again.");
            }
        } catch (error) {
            console.error("Error sending message:", error);
            setContactStatus("An error occurred. Please try again.");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full"></div>
                <span className="ml-3 text-gray-600">Loading profile...</span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-red-500 text-6xl mb-4">⚠️</div>
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">Profile Not Found</h1>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <Link 
                        href="/profiles" 
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Back to Professionals
                    </Link>
                </div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-gray-400 text-6xl mb-4">👤</div>
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">User Not Found</h1>
                    <p className="text-gray-600 mb-6">This profile does not exist or has been removed.</p>
                    <Link 
                        href="/profiles" 
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Back to Professionals
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <>
            {/* JSON-LD Structured Data for SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Person",
                        "name": user.name,
                        "jobTitle": user.profession,
                        "description": user.bio,
                        "image": user.profile_image_url || "/uploads/user_nopic.jpg",
                        "email": user.email,
                        "telephone": user.phone,
                        "url": `https://omega-realestate.com/profiles/${slug}`,
                        "worksFor": {
                            "@type": "Organization",
                            "name": "Omega Real Estate",
                            "url": "https://omega-realestate.com"
                        },
                        "address": {
                            "@type": "PostalAddress",
                            "addressLocality": "Kathmandu",
                            "addressCountry": "Nepal"
                        },
                        "sameAs": [
                            `https://omega-realestate.com/profiles/${slug}`
                        ]
                    })
                }}
            />

            <div className="min-h-screen bg-gray-50">
                {/* Breadcrumbs with Schema */}
                <nav aria-label="Breadcrumb">
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify({
                                "@context": "https://schema.org",
                                "@type": "BreadcrumbList",
                                "itemListElement": [
                                    {
                                        "@type": "ListItem",
                                        "position": 1,
                                        "name": "Home",
                                        "item": "https://omega-realestate.com"
                                    },
                                    {
                                        "@type": "ListItem",
                                        "position": 2,
                                        "name": "Professionals",
                                        "item": "https://omega-realestate.com/profiles"
                                    },
                                    {
                                        "@type": "ListItem",
                                        "position": 3,
                                        "name": user.name,
                                        "item": `https://omega-realestate.com/profiles/${slug}`
                                    }
                                ]
                            })
                        }}
                    />
                </nav>

                <div className="max-w-6xl mx-auto p-6">
                    {/* Profile Header with enhanced SEO elements */}
                    <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                            <img
                                src={user.profile_image_url || "/uploads/user_nopic.jpg"}
                                alt={`${user.name} - ${user.profession} at Omega Real Estate`}
                                className="w-32 h-32 rounded-full object-cover border-4 border-blue-100"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = '/uploads/user_nopic.jpg';
                                }}
                                loading="eager"
                                itemProp="image"
                            />
                            <div className="flex-1 text-center md:text-left" itemScope itemType="https://schema.org/Person">
                                <h1 className="text-3xl font-bold text-gray-800 mb-2" itemProp="name">
                                    {user.name}
                                </h1>
                                {user.profession && (
                                    <div className="flex items-center justify-center md:justify-start mb-4">
                                        <BriefcaseIcon className="h-5 w-5 text-blue-600 mr-2" />
                                        <span className="text-lg text-blue-600 font-semibold" itemProp="jobTitle">
                                            {user.profession}
                                        </span>
                                    </div>
                                )}
                                {user.bio && (
                                    <p className="text-gray-600 leading-relaxed mb-6" itemProp="description">
                                        {user.bio}
                                    </p>
                                )}
                                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                    {user.email && (
                                        <div className="flex items-center text-gray-600">
                                            <EnvelopeIcon className="h-5 w-5 mr-2" />
                                            <span className="break-all" itemProp="email">{user.email}</span>
                                        </div>
                                    )}
                                    {user.phone && (
                                        <div className="flex items-center text-gray-600">
                                            <PhoneIcon className="h-5 w-5 mr-2" />
                                            <span itemProp="telephone">{user.phone}</span>
                                        </div>
                                    )}
                                </div>
                                {user.ktmcoins !== undefined && (
                                    <div className="mt-4 inline-flex items-center bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full">
                                        <span className="font-semibold">KTM Coins: {user.ktmcoins}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-lg shadow-lg p-8">
                                <div className="flex items-center mb-6">
                                    <PaperAirplaneIcon className="h-6 w-6 text-blue-600 mr-3" />
                                    <h2 className="text-2xl font-bold text-gray-800">Contact {user.name}</h2>
                                </div>

                                <form onSubmit={handleSendMessage} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Your Name
                                            </label>
                                            <input
                                                type="text"
                                                value={senderName}
                                                onChange={(e) => setSenderName(e.target.value)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                placeholder="Enter your full name"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Your Email
                                            </label>
                                            <input
                                                type="email"
                                                value={senderEmail}
                                                onChange={(e) => setSenderEmail(e.target.value)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                placeholder="Enter your email address"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            value={contactMessage}
                                            onChange={(e) => setContactMessage(e.target.value)}
                                            rows={6}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                            placeholder="Write your message here..."
                                            required
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center"
                                    >
                                        <PaperAirplaneIcon className="h-5 w-5 mr-2" />
                                        Send Message
                                    </button>
                                </form>

                                {contactStatus && (
                                    <div className={`mt-4 p-4 rounded-lg ${
                                        contactStatus.includes('successfully') 
                                            ? 'bg-green-50 text-green-800 border border-green-200' 
                                            : 'bg-red-50 text-red-800 border border-red-200'
                                    }`}>
                                        {contactStatus}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Similar Professionals Sidebar */}
                        <div>
                            <div className="bg-white rounded-lg shadow-lg p-6">
                                <div className="flex items-center mb-6">
                                    <UsersIcon className="h-6 w-6 text-blue-600 mr-3" />
                                    <h3 className="text-xl font-bold text-gray-800">Similar Professionals</h3>
                                </div>

                                {similarUsers.length > 0 ? (
                                    <div className="space-y-4">
                                        {similarUsers.slice(0, 5).map((similarUser) => {
                                            const similarUserSlug = createUserSlug(similarUser.name, similarUser.id);
                                            return (
                                                <Link key={similarUser.id} href={`/profiles/${similarUserSlug}`}>
                                                    <div className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border border-gray-100">
                                                        <img
                                                            src={similarUser.profile_image_url || "/uploads/user_nopic.jpg"}
                                                            alt={`${similarUser.name} - ${similarUser.profession}`}
                                                            className="w-12 h-12 rounded-full object-cover mr-3"
                                                            onError={(e) => {
                                                                (e.target as HTMLImageElement).src = '/uploads/user_nopic.jpg';
                                                            }}
                                                            loading="lazy"
                                                        />
                                                        <div>
                                                            <h4 className="font-semibold text-gray-800">{similarUser.name}</h4>
                                                            {similarUser.profession && (
                                                                <p className="text-sm text-gray-600">{similarUser.profession}</p>
                                                            )}
                                                        </div>
                                                    </div>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <p className="text-gray-500 text-center py-8">
                                        No similar professionals found
                                    </p>
                                )}

                                <div className="mt-6 pt-6 border-t">
                                    <Link
                                        href="/profiles"
                                        className="w-full bg-gray-100 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-center block font-semibold"
                                    >
                                        View All Professionals
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
