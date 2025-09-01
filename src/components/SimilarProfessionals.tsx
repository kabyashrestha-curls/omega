import Link from "next/link";

interface SimilarUser {
  id: number;
  name: string;
  profession?: string;
  profile_image_url?: string;
  slug?: string;
}

interface SimilarProfessionalsProps {
  users: SimilarUser[];
}

export default function SimilarProfessionals({ users }: SimilarProfessionalsProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-4">Similar Professionals</h2>
      {users.length > 0 ? (
        <div className="space-y-4">
          {users.slice(0, 5).map((su) => (
            <Link key={su.id} href={`/profiles/${su.slug || su.id}`}>
              <div className="flex items-center cursor-pointer hover:bg-gray-50 p-3 rounded transition">
                <img
                  src={su.profile_image_url || "/uploads/user_nopic.jpg"}
                  alt={su.name}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <p className="font-semibold">{su.name}</p>
                  {su.profession && <p className="text-sm text-gray-600">{su.profession}</p>}
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center py-4">No similar professionals found</p>
      )}
    </div>
  );
}
