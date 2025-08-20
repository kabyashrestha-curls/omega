import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FaList,
  FaPlus,
  FaMap,
  FaRegNewspaper,
  FaImage,
  FaHome,
  FaUser,
  FaCog,
  FaChartBar,
  FaBuilding,
  FaUsers,
  FaEdit,
  FaTasks
} from 'react-icons/fa';
import { CogIcon } from 'lucide-react';

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  icon: React.ReactNode;
  isActive?: boolean;
  badge?: number;
}

interface User {
  name: string;
  ktmcoins: number;
  profile_image_url: string;
  email?: string;
}

const UserSidebar: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/get-user', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        }
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const navigationSections = [
  
    {
      title: 'Properties',
      items: [
        { href: '/dashboard/manage-properties', icon: <FaHome className="w-5 h-5" />, label: 'My Properties' },
        { href: '/dashboard/add-property', icon: <FaPlus className="w-5 h-5" />, label: 'Add Property' },
      ]
    },
    
   
    {
      title: 'User',
      items: [
        { href: '/dashboard/profile', icon: <FaUser className="w-5 h-5" />, label: 'Profile Settings' },
        
      ]
    }
  ];

  if (loading) {
    return (
      <nav className="flex flex-col space-y-4 mt-5 text-white rounded-xl bg-gradient-to-b from-slate-800 to-slate-900 p-6 w-full shadow-2xl border border-slate-700">
        <div className="animate-pulse">
          <div className="h-24 w-24 bg-slate-700 rounded-full mx-auto mb-4"></div>
          <div className="h-4 bg-slate-700 rounded mb-2"></div>
          <div className="h-3 bg-slate-700 rounded w-2/3 mx-auto mb-6"></div>
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-10 bg-slate-700 rounded mb-2"></div>
          ))}
        </div>
      </nav>
    );
  }

  return (
    <nav className="flex flex-col space-y-4 mt-5 text-white rounded-xl bg-gradient-to-b from-slate-800 to-slate-900 p-6 w-full shadow-2xl border border-slate-700 backdrop-blur-sm">
      {user && (
        <div className="text-center mb-6 pb-6 border-b border-slate-600">
          <div className="relative inline-block mb-4">
            <img
              src={user.profile_image_url || '/uploads/user_nopic.jpg'}
              alt={`${user.name}'s profile`}
              className="w-20 h-20 rounded-full object-cover border-4 border-slate-600 shadow-lg mx-auto transition-all duration-300 hover:border-red-400 hover:shadow-red-400/20"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/uploads/user_nopic.jpg';
              }}
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-slate-800"></div>
          </div>
          <div>
            <p className="text-lg font-bold text-white mb-1">{user.name}</p>
            <p className="text-sm text-slate-400 mb-2">{user.email || 'Professional Member'}</p>
            
          </div>
        </div>
      )}

      <div className="space-y-6">
        {navigationSections.map((section, sectionIndex) => (
          <div key={section.title}>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">
              {section.title}
            </h3>
            <div className="space-y-1">
              {section.items.map((item) => (
                <NavLink
                  key={item.href}
                  href={item.href}
                  icon={item.icon}
                  isActive={pathname === item.href}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>

      
    </nav>
  );
};

const NavLink: React.FC<NavLinkProps> = ({ href, children, icon, isActive = false, badge }) => {
  return (
    <Link href={href} className="block group">
      <div className={`flex items-center justify-between p-3 rounded-lg transition-all duration-300 transform hover:scale-105 ${isActive
          ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-500/25'
          : 'text-slate-300 hover:bg-slate-700 hover:text-white hover:shadow-lg'
        }`}>
        <div className="flex items-center">
          <span className={`mr-3 transition-colors duration-300 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'
            }`}>
            {icon}
          </span>
          <span className="font-medium">{children}</span>
        </div>
        {badge && badge > 0 && (
          <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full min-w-[20px] text-center">
            {badge > 99 ? '99+' : badge}
          </span>
        )}
        <div className={`w-1 h-6 rounded-full transition-all duration-300 ${isActive ? 'bg-white' : 'bg-transparent group-hover:bg-slate-400'
          }`} />
      </div>
    </Link>
  );
};

export default UserSidebar;
