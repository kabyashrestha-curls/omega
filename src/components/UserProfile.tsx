import React from 'react';
import Image from 'next/image';

interface UserProfileProps {
  userName: string | null;
  userProfileImage: string | undefined;
}

const UserProfile: React.FC<UserProfileProps> = ({ userName, userProfileImage }) => {
  return (
    <div className="flex flex-col items-center mb-6">
      {userProfileImage ? (
        <div className="relative w-24 h-24 mb-2">
          <Image
            src={userProfileImage}
            alt="User Profile"
            layout="fill"
            objectFit="cover"
            className="rounded-full"
          />
        </div>
      ) : (
        <div className="w-24 h-24 mb-2 bg-gray-200 rounded-full" />
      )}
      <p className="text-center text-xl font-semibold">{userName}</p>
    </div>
  );
};

export default UserProfile;
