import PropertyTabs from './PropertyTabs';
import PropertyDetailsCard from './PropertyDetailsCard';
import UserProfile from './UserProfile';
import NearbyProperties from './NearbyProperties';
import LatestProfessionals from './LatestProfessionals';

export interface PropertySidebarProps {
  listing: any;
  userName: string | null;
  userProfileImage?: string;
  userPhone: string | null;
  userEmail: string | null;
  isLoggedIn: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  nearbyListings: any[];
  category: any;
}

const PropertySidebar: React.FC<PropertySidebarProps> = ({
  listing,
  userName,
  userProfileImage,
  userPhone,
  userEmail,
  isLoggedIn,
  activeTab,
  setActiveTab,
  nearbyListings,
  category,
}) => {
  return (
    <div className="col-span-1 bg-slate-800 p-6 text-white shadow-lg space-y-6">
      <UserProfile userName={userName} userProfileImage={userProfileImage} />
      <PropertyTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        listing={listing}
        userPhone={userPhone}
        userEmail={userEmail}
        isLoggedIn={isLoggedIn}
        category={category}
      />
      <PropertyDetailsCard listing={listing} />
      <NearbyProperties listings={nearbyListings} />
      <LatestProfessionals />
    </div>
  );
};

export default PropertySidebar;
