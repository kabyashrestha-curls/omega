interface UserProfileCoverProps {
    coverUrl?: string;
    profileUrl?: string;
    name: string;
  }
  
  export default function UserProfileCover({ coverUrl, profileUrl, name }: UserProfileCoverProps) {
    return (
      <div
        className="h-60 w-full relative bg-gray-200"
        style={{
          backgroundImage: `url(${coverUrl || "/uploads/default-project-image.jpg"})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-16 md:left-20 md:translate-x-0">
          <img
            src={profileUrl || "/uploads/user_nopic.jpg"}
            alt={name}
            className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
          />
        </div>
      </div>
    );
  }
  