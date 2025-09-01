"use client";
import { useState, useEffect } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useRouter } from "next/navigation";

interface BookmarkButtonProps {
  propertyId: number;
  isLoggedIn: boolean;
  initialBookmarked?: boolean;
}

const BookmarkButton: React.FC<BookmarkButtonProps> = ({
  propertyId,
  isLoggedIn,
  initialBookmarked = false,
}) => {
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const router = useRouter();

  // Always fetch status when logged in
  useEffect(() => {
    if (!isLoggedIn) return;

    const fetchStatus = async () => {
      try {
        const res = await fetch(`/api/bookmarks?idsOnly=true`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          // data.bookmarks is now an array of IDs
          setBookmarked(data.bookmarks.includes(propertyId));
        }
      } catch (err) {
        console.error("Failed to fetch bookmarks:", err);
      }
    };

    fetchStatus();
  }, [propertyId, isLoggedIn]);

  const toggleBookmark = async () => {
    if (!isLoggedIn) return router.push("/login");

    const nextState = !bookmarked;
    setBookmarked(nextState); // optimistic update

    try {
      const action = nextState ? "add" : "remove";
      const res = await fetch("/api/bookmarks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ propertyId, action }),
      });

      if (!res.ok) {
        // revert if API fails
        setBookmarked(!nextState);
      }
    } catch (err) {
      setBookmarked(!nextState);
      console.error("Failed to toggle bookmark:", err);
    }
  };

  return (
    <button
      aria-pressed={bookmarked}
      onClick={toggleBookmark}
      className={`
        fixed top-1/3 right-6 z-50
        p-4 rounded-full shadow-xl
        transition-all duration-300
        flex items-center justify-center
        ${bookmarked ? "bg-red-500 text-white" : "bg-white text-red-500 hover:bg-red-50"}
        hover:scale-110
      `}
      title={bookmarked ? "Remove Bookmark" : "Add Bookmark"}
    >
      {bookmarked ? <FaHeart className="text-2xl" /> : <FaRegHeart className="text-2xl" />}
    </button>
  );
};

export default BookmarkButton;
