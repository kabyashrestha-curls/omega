import Image from 'next/image';

interface Listing {
  id: number;
  title: string;
  category: string;
  latitude: string;
  longitude: string;
  image_urls: string[];
  description?: string;
  slug: string;
}

interface ListingOverlayProps {
  listing: Listing;
}

const ListingOverlay: React.FC<ListingOverlayProps> = ({ listing }) => (
  <div className="flex flex-col items-center cursor-pointer p-1 text-center">
    <Image
      src={listing.image_urls[0] || ''}
      alt={listing.title}
      width={32}
      height={32}
      className="rounded-full object-cover"
    />
    <h4 className="text-xs font-medium mt-1">{listing.title}</h4>
  </div>
);

export default ListingOverlay;
