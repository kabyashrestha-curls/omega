interface AboutSectionProps {
    bio?: string;
  }
  
  export default function AboutSection({ bio }: AboutSectionProps) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-3">About</h2>
        <p className="text-gray-600">{bio || "No bio available for this professional."}</p>
      </div>
    );
  }
  