import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { FaHeart, FaPlus, FaMap, FaRegNewspaper, FaImage, FaHome, FaBookmark } from 'react-icons/fa';
import { CogIcon } from 'lucide-react';

const UserSidebar: React.FC = () => {
  const [user, setUser] = useState<{ name: string; ktmcoins: number; profile_image_url: string } | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch('/api/get-user', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data);
      }
    };

    fetchUser();
  }, []);

  return (
    <nav className="flex flex-col space-y-2 mt-5 text-white rounded-lg bg-slate-800 p-4 w-full">
      {user && (
        <div className="flex items-center space-x-4 mb-4">
          <img
            src={user.profile_image_url}
            alt={`${user.name}'s profile`}
            className="w-32 h-32 rounded-full object-cover"
          />
          <div>
            <p className="text-lg font-semibold">{user.name}</p>
          </div>
        </div>
      )}

      <NavLink href="/dashboard/manage-properties" icon={<FaHome className="w-5 h-5" />}>
        Properties
      </NavLink>

      {/* New Nav Item for Manage Bookmarks */}
      <NavLink href="/dashboard/manage-bookmarks" icon={<FaHeart className="w-5 h-5" />}>
        Bookmarks
      </NavLink>

      <NavLink href="/dashboard/profile" icon={<CogIcon className="w-5 h-5" />}>
        User
      </NavLink>
    </nav>
  );
};

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  icon: React.ReactNode;
}

const NavLink: React.FC<NavLinkProps> = ({ href, children, icon }) => {
  return (
    <Link href={href} className="block">
      <p className="flex items-center p-2 bg-slate-600 text-white rounded hover:bg-slate-700 transition-colors duration-300">
        <span className="mr-3">{icon}</span>
        <span>{children}</span>
      </p>
    </Link>
  );
};

export default UserSidebar;
