import React, { useEffect, useRef, useState } from 'react';
import 'ol/ol.css';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import { fromLonLat, toLonLat } from 'ol/proj';
import OSM from 'ol/source/OSM';
import Feature from 'ol/Feature';
import Point from 'ol/geom/Point';
import { Style, Text, Fill, Stroke, Icon } from 'ol/style';
import { FullScreen, Zoom } from 'ol/control';
import { defaults as defaultControls } from 'ol/control';
import { Select } from 'ol/interaction';
import CategoryFilter from './CategoryFilterX';
import LocationModal from './LocationModal';
import { FaBed, FaHiking, FaSun, FaBell, FaBox, FaMountain, FaShoppingBag, FaCar, FaTree } from 'react-icons/fa';
import ReactDOMServer from 'react-dom/server';

const MapComponent = () => {
  const mapRef = useRef<Map | null>(null);
  const [locations, setLocations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['attractions']);
  const [elevationThreshold, setElevationThreshold] = useState<number>(1);
  const [selectedLocation, setSelectedLocation] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categoryIcons: Record<string, JSX.Element> = {
   
    attraction: <FaTree size={24} color="green" />,
    destination: <FaHiking size={24} color="orange" />,
    mountain: <FaMountain size={24} color="blue" />,
    misc: <FaBox size={24} color="grey" />,
  };

  // Fetch locations from the external API
  const fetchExternalLocations = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/locations');
      if (!response.ok) throw new Error('Failed to fetch locations from external API');
      const data = await response.json();
      console.log('Fetched external locations:', data);
      setLocations(data.locations || []);
    } catch (err) {
      console.error('Error fetching external locations:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchLocations = async (extent: number[]) => {
    const [minLon, minLat] = toLonLat([extent[0], extent[1]]);
    const [maxLon, maxLat] = toLonLat([extent[2], extent[3]]);
    
    let url = '/api/locations';
    
    const params: Record<string, string> = {};

    if (selectedCategories.length > 0) {
      params.categories = selectedCategories.join(',');
    }
    if (elevationThreshold) {
      params.elevationThreshold = String(elevationThreshold);
    }

    params.minLon = String(minLon);
    params.minLat = String(minLat);
    params.maxLon = String(maxLon);
    params.maxLat = String(maxLat);

    url += '?' + new URLSearchParams(params).toString();

    console.log("Fetching locations from URL:", url);

    try {
      setLoading(true);
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Failed to fetch locations: ${response.statusText}`);
      const data = await response.json();
      console.log("Fetched locations:", data);
      setLocations(data.locations || []);
    } catch (err) {
      console.error('Error fetching locations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const map = mapRef.current;

    if (map) {
      console.log("Map initialized successfully");

      const initialExtent = map.getView().calculateExtent(map.getSize());
      console.log("Initial map extent:", initialExtent); 
      fetchLocations(initialExtent); // Fetch initial locations

      const handleMoveEnd = () => {
        const extent = map.getView().calculateExtent(map.getSize());
        console.log("Map moved, new extent:", extent); 
        fetchLocations(extent);
      };

      map.on('moveend', handleMoveEnd);

      return () => {
        map.un('moveend', handleMoveEnd);
      };
    }
  }, [selectedCategories, elevationThreshold]);

  // Call the external API once everything loads
  useEffect(() => {
    fetchExternalLocations(); // Call the external API after the initial load
  }, []); // Empty dependency array to call it only once when the component is mounted

  useEffect(() => {
    console.log("Locations data updated:", locations);
    if (!mapRef.current) {
      console.log("Initializing the map vector layer");
      const vectorSource = new VectorSource();
      const vectorLayer = new VectorLayer({
        source: vectorSource,
      });
  
      const map = new Map({
        target: 'map',
        layers: [
          new TileLayer({
            source: new OSM(),
          }),
          vectorLayer,
        ],
        view: new View({
          center: fromLonLat([85.324, 27.6872]), // Set initial center
          zoom: 7,
        }),
        controls: defaultControls().extend([new FullScreen(), new Zoom()]),
      });
  
      mapRef.current = map;

      map.on('pointermove', (event) => {
        const pixel = map.getEventPixel(event.originalEvent);
        const hit = map.hasFeatureAtPixel(pixel);

        const element = map.getTargetElement();
        element.style.cursor = hit ? 'pointer' : '';
      });

      const selectInteraction = new Select({
        layers: [vectorLayer],
      });

      selectInteraction.on('select', (e: any) => {
        const selectedFeature = e.selected[0];
        if (selectedFeature) {
          setSelectedLocation(selectedFeature.get('location'));
          setIsModalOpen(true);
        }
      });

      map.addInteraction(selectInteraction);
    }

    const vectorLayer = mapRef.current?.getLayers().item(1) as VectorLayer;
    const vectorSource = vectorLayer?.getSource() as VectorSource;
  
    if (vectorSource) {
      vectorSource.clear();

      locations.forEach((location) => {
        console.log("Adding marker for location:", location);
        const coords = fromLonLat([location.lon, location.lat]);
        const feature = new Feature({
          geometry: new Point(coords),
          name: location.title,
        });

        const iconName = location.category.toLowerCase() || 'attractions';
        const categoryIcon = categoryIcons[iconName] || categoryIcons['attractions'];
        const iconHtml = ReactDOMServer.renderToStaticMarkup(categoryIcon);

        feature.setStyle(
          new Style({
            image: new Icon({
              src: `data:image/svg+xml,${encodeURIComponent(iconHtml)}`,
              scale: 1.25,
              anchor: [0.5, 0.5],
            }),
            text: new Text({
              text: location.title,
              font: '12px sans-serif',
              fill: new Fill({ color: '#000' }),
              stroke: new Stroke({ color: '#fff', width: 2 }),
              offsetY: 20,
              textAlign: 'center',
              scale: 1.2,
            }),
          })
        );

        feature.set('location', location);
        vectorSource.addFeature(feature);
      });
    }
  }, [locations]);

  return (
    <div>
      <div id="map" style={{ width: '100%', height: '440px' }}></div>
      <CategoryFilter
        onCategoryChange={setSelectedCategories}
        onElevationChange={setElevationThreshold}
      />
      <LocationModal
        isOpen={isModalOpen}
        slug={selectedLocation?.slug || null} 
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default MapComponent;
