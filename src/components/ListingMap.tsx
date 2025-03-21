import React, { useEffect, useRef, useState } from 'react';
import 'ol/ol.css';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import { fromLonLat } from 'ol/proj';
import OSM from 'ol/source/OSM';
import Feature from 'ol/Feature';
import Point from 'ol/geom/Point';
import { Style, Icon } from 'ol/style';
import ReactDOMServer from 'react-dom/server';
import Overlay from 'ol/Overlay';
import Link from 'next/link';
import { FaUtensils, FaShoppingBag, FaBed, FaCar, FaHiking, FaBell, FaBox, FaSun } from 'react-icons/fa';
import Image from 'next/image';
import ReactDOM from 'react-dom';

const categories = [
  { id: 12, name: 'Restaurants', slug: 'restaurants', icon: <FaUtensils /> },
  { id: 13, name: 'Shopping', slug: 'shopping', icon: <FaShoppingBag /> },
  { id: 16, name: 'Accommodation', slug: 'accommodation', icon: <FaBed /> },
  { id: 24, name: 'Transportation', slug: 'transportation', icon: <FaCar /> },
  { id: 32, name: 'Activities', slug: 'activities', icon: <FaHiking /> },
  { id: 33, name: 'Events', slug: 'events', icon: <FaBell /> },
  { id: 35, name: 'Misc', slug: 'misc', icon: <FaBox /> },
  { id: 37, name: 'Attractions', slug: 'attractions', icon: <FaSun /> },
];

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

const ListingMap: React.FC = () => {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [categoryVisibility, setCategoryVisibility] = useState<Record<string, boolean>>(
    categories.reduce((acc, category) => {
      acc[category.slug] = true;
      return acc;
    }, {} as Record<string, boolean>)
  );


  
  const [isCategoryVisible, setIsCategoryVisible] = useState<boolean>(false);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await fetch('/api/get-all-lists');
        if (!response.ok) throw new Error('Failed to fetch listings');
        const data: Listing[] = await response.json();
        setListings(data);
      } catch (error: unknown) {
        setError(error instanceof Error ? error.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    const map = new Map({
      target: mapRef.current,
      layers: [new TileLayer({ source: new OSM() })],
      view: new View({ center: fromLonLat([85.324, 27.7172]), zoom: 10 }),
    });

    const vectorSource = new VectorSource();
    const markerLayer = new VectorLayer({ source: vectorSource });
    map.addLayer(markerLayer);

    const OverlayContent: React.FC<{ listing: Listing; onClick: () => void }> = ({ listing, onClick }) => {
      return (
        <div
          className="listing-overlay bg-white rounded-lg shadow-md p-2 flex items-center space-x-2 cursor-pointer"
          onClick={onClick}
        >
          <div className="flex flex-col items-center text-center">
            <Image
              src={listing.image_urls[0] || '/uploads/default-project-image.jpg'}
              alt={listing.title}
              width={32}
              height={32}
              className="w-8 h-8 rounded-full object-cover"
            />
            <h4 className="text-xs font-medium mt-1">{listing.title}</h4>
          </div>
        </div>
      );
    };

    const addMarkers = () => {
      vectorSource.clear();
      listings.forEach((listing) => {
        if (!categoryVisibility[listing.category]) return;
    
        const coordinates = fromLonLat([
          parseFloat(listing.longitude),
          parseFloat(listing.latitude),
        ]);
    
        const marker = new Feature({ geometry: new Point(coordinates) });
        const categoryData = categories.find(cat => cat.slug === listing.category);
        const IconComponent = categoryData ? categoryData.icon : <FaBox />;
        const svgString = `
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
            ${ReactDOMServer.renderToStaticMarkup(IconComponent)}
          </svg>`;
        const iconUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svgString)}`;
    
        marker.setStyle(new Style({
          image: new Icon({ src: iconUrl, anchor: [0.5, 1], scale: 1 }),
        }));
    
        vectorSource.addFeature(marker);
    
        const overlayDiv = document.createElement('div');
        overlayDiv.className = 'overlay-content-container';
    
        ReactDOM.render(
          <OverlayContent listing={listing} onClick={() => setSelectedListing(listing)} />,
          overlayDiv
        );
    
        const overlay = new Overlay({
          element: overlayDiv,
          positioning: 'bottom-center',
          stopEvent: false,
        });
        overlay.setPosition(coordinates);
        map.addOverlay(overlay);
      });
    
      if (vectorSource.getFeatures().length > 0) {
        const extent = vectorSource.getExtent();
        map.getView().fit(extent, { padding: [100, 20, 20, 20], duration: 1000 });
      }
    };
    
    
    addMarkers();

    map.on('click', () => setSelectedListing(null));

    return () => {
      map.setTarget(undefined);
    };
  }, [listings, categoryVisibility]);

  

  const handleCategoryChange = (slug: string) => {
    setCategoryVisibility(prev => ({
      ...prev,
      [slug]: !prev[slug],
    }));
  };

  const truncateDescription = (description: string | undefined) => {
    if (!description) return '';
    const words = description.split(' ');
    return words.length > 21 ? words.slice(0, 21).join(' ') + '...' : description;
  };

  const toTitleCase = (str: string) => {
    return str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase());
  };

  if (error) return <div>Error: {error}</div>;

  return (
    <div className="relative flex">
      <button
        className="absolute right-4 z-10 bg-slate-600 text-white rounded p-2"
        onClick={() => setIsCategoryVisible(prev => !prev)}
      >
        {isCategoryVisible ? 'Hide Categories' : 'Filter'}
      </button>

      {isCategoryVisible && (
        <div className="absolute right-4 z-10 bg-white border rounded shadow p-2 w-56">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold">Categories</h3>
            <button
              className="text-red-500 text-3xl hover:text-red-700"
              onClick={() => setIsCategoryVisible(false)}
            >
              &times;
            </button>
          </div>
          {categories.map((category) => (
            <label key={category.id} className="flex items-center mt-2">
              <input
                type="checkbox"
                checked={categoryVisibility[category.slug]}
                onChange={() => handleCategoryChange(category.slug)}
                className="mr-2"
              />
              <span>{category.name}</span>
            </label>
          ))}
        </div>
      )}

      <div ref={mapRef} style={{ height: '420px' }} className="w-full" />

      {selectedListing && (
  <Link href={`/lists/${selectedListing.slug}`}>
    <div className="absolute top-4 left-4 w-1/3 sm:w-1/4 lg:w-1/5 p-4 bg-white border rounded-lg shadow-md z-10">
      {/* Title */}
      <h2 className="text-lg sm:text-xl text-slate-800 font-bold mb-2 text-center sm:text-left">
        {selectedListing.title}
      </h2>
      
      {/* Image and description */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-3">
        {selectedListing.image_urls && selectedListing.image_urls[0] ? (
          <Image
            src={selectedListing.image_urls[0]}
            alt={selectedListing.title}
            width={220}
            height={80}
            className="rounded-lg mb-2 sm:mb-0 object-cover"
            layout="fixed"
          />
        ) : (
          <Image
            src="/uploads/default-project-image.jpg"
            alt="Default Image"
            width={220}
            height={80}
            className="rounded-lg mb-2 sm:mb-0 object-cover"
            layout="fixed"
          />
        )}
      
      </div>

      <div className='mb-2'>  <p
          className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-1 sm:mb-0"
          dangerouslySetInnerHTML={{
            __html: truncateDescription(selectedListing.description),
          }}
        /></div>

      {/* Category Icon and Name */}
      <div className="flex items-center text-xs sm:text-sm text-gray-500">
        {categories
          .filter(category => category.slug === selectedListing.category)
          .map((category) => (
            <div key={category.id} className="flex items-center space-x-1">
              <span className="text-xl">{category.icon}</span>
              <span className="font-semibold">{toTitleCase(category.name)}</span>
            </div>
          ))}
      </div>
    </div>
  </Link>
)}

    </div>
  );
};

export default ListingMap;
