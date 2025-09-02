import { FaInfoCircle, FaEnvelope } from 'react-icons/fa';
import CategorySection from './CategorySection';
import ListingContactForm from './ListingContactForm';
import PhoneNumberSection from './PhoneNumberSection';

export interface PropertyTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  listing: any; // should contain ownerId, slug, title
  userPhone: string | null;
  userEmail: string | null;
  isLoggedIn: boolean;
  category: any;
}

const PropertyTabs: React.FC<PropertyTabsProps> = ({
  activeTab,
  setActiveTab,
  listing,
  userPhone,
  userEmail,
  isLoggedIn,
  category,
}) => {
  return (
    <div className="space-y-4">
      {/* Tab Buttons */}
      <div className="flex space-x-4 mb-4">
        <button
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
            activeTab === 'details' ? 'bg-sky-600' : 'bg-slate-700'
          } hover:bg-sky-500`}
          onClick={() => setActiveTab('details')}
        >
          <FaInfoCircle /> <span>Details</span>
        </button>

        {userEmail && userEmail !== 'null' && (
          <button
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
              activeTab === 'contact' ? 'bg-sky-600' : 'bg-slate-700'
            } hover:bg-sky-500`}
            onClick={() => setActiveTab('contact')}
          >
            <FaEnvelope /> <span>Contact</span>
          </button>
        )}
      </div>

      {/* Tab Content */}
      {activeTab === 'details' && (
        <>
          <CategorySection category={category} />
          <PhoneNumberSection userPhone={userPhone} isLoggedIn={isLoggedIn} />
        </>
      )}

      {activeTab === 'contact' && userEmail && userEmail !== 'null' && listing?.user_id && (
        <ListingContactForm
          ownerId={listing.user_id}
          listingSlug={listing.slug}
          listingTitle={listing.title}
        />
      )}
    </div>
  );
};

export default PropertyTabs;
