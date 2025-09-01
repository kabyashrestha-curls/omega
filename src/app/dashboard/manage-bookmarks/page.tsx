"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import jwt from "jsonwebtoken";
import Link from "next/link";
import { FiEye } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import Image from "next/image";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface Property {
  id: number;
  title: string;
  description: string;
  images: string[];
  created_at: string;
  slug: string;
  price: number;
  area: number;
}

export default function ManageBookmarks() {
  const [user, setUser] = useState<{ userId: number; email: string } | null>(null);
  const [bookmarks, setBookmarks] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const user = jwt.decode(token) as { userId: number; email: string };
    setUser(user);
    fetchBookmarks(token);
  }, [router]);

  const fetchBookmarks = async (token: string) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/bookmarked-properties", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to fetch bookmarks");

      const data: Property[] = await res.json();
      setBookmarks(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch bookmarks");
    } finally {
      setIsLoading(false);
    }
  };

  const removeBookmark = async (propertyId: number) => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/login");

    try {
      const res = await fetch("/api/bookmarks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ propertyId, action: "remove" }),
      });

      if (res.ok) {
        setBookmarks(prev => prev.filter(p => p.id !== propertyId));
        toast.success("Bookmark removed");
      } else {
        toast.error("Failed to remove bookmark");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to remove bookmark");
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="container mx-auto px-4 py-8 bg-gray-900 text-white">
        <h1 className="text-3xl font-bold mb-8">My Bookmarks</h1>

        {isLoading ? (
          <p>Loading bookmarks...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bookmarks.length > 0 ? (
              bookmarks.map((property) => (
                <div
                  key={property.id}
                  className="bg-gray-800 rounded-xl p-4 shadow-md flex flex-col relative"
                >
                  {/* Remove bookmark button */}
                  <button
                    onClick={() => removeBookmark(property.id)}
                    className="absolute top-2 right-2 text-red-500 hover:text-red-600"
                    title="Remove Bookmark"
                  >
                    <FaHeart size={24} />
                  </button>

                  {property.images && property.images[0] && (
                    <Image
                      src={property.images[0]}
                      alt={property.title}
                      width={320}
                      height={200}
                      className="w-full h-40 object-cover rounded-lg mb-4"
                    />
                  )}
                  <h2 className="text-lg font-bold text-white mb-2">
                    {property.title}
                  </h2>
                  <p className="text-sm text-gray-400">
                    {new Date(property.created_at).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                  <p className="text-sm text-gray-300 mt-1">
                    Price: Rs. {property.price} | Area: {property.area} m²
                  </p>

                  <div className="flex items-center justify-end mt-4 space-x-2">
                    <Link href={`/properties/${property.slug}`}>
                      <p className="bg-lime-500 hover:bg-lime-600 text-white px-3 py-1 rounded-xl transition">
                        <FiEye className="inline-block" />
                      </p>
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <p>You have no bookmarked properties.</p>
            )}
          </div>
        )}
      </div>
    </>
  );
}
