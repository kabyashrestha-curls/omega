import { useEffect, useRef, useState } from 'react';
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
import { Style, Icon, Text, Fill, Stroke } from 'ol/style';
import { FullScreen, Zoom, defaults as defaultControls } from 'ol/control';
import ReactDOMServer from 'react-dom/server';

const useFilteredMap = (locations: any[], selectedCategories: string[], elevationThreshold: number) => {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const [map, setMap] = useState<Map | null>(null);
  const [vectorSource] = useState(new VectorSource());
  const [locationDetails, setLocationDetails] = useState<any>(null);
  const [popupVisible, setPopupVisible] = useState<boolean>(false);

  // Fetch location details
  const fetchLocationDetails = async (slug: string) => {
    try {
      const response = await fetch(`/api/get-list-by-slug/${slug}`);
      const details = await response.json();
      setLocationDetails(details);
      setPopupVisible(true);
    } catch (error) {
      console.error('Error fetching location details:', error);
    }
  };

  useEffect(() => {
    if (!mapRef.current) return;

    const initialMap = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
      ],
      view: new View({
        center: fromLonLat([85.324, 27.7172]),
        zoom: 12,
        minZoom: 6,
        maxZoom: 18,
      }),
      controls: defaultControls().extend([
        new FullScreen(),
        new Zoom(),
      ]),
    });

    const markerLayer = new VectorLayer({ source: vectorSource });
    initialMap.addLayer(markerLayer);
    setMap(initialMap);

    initialMap?.on('click', (event) => {
      const feature = initialMap?.forEachFeatureAtPixel(event.pixel, (feature) => feature);
      if (feature) {
        const slug = feature.get('slug');
        console.log('Feature clicked, slug:', slug); // Log the slug when a feature is clicked
        if (slug) {
          fetchLocationDetails(slug); // Show location details in the modal
        }
      }
    });

    initialMap?.on('pointermove', (event) => {
      const hit = initialMap?.forEachFeatureAtPixel(event.pixel, () => true);
      const target = initialMap?.getTarget();

      if (target instanceof HTMLElement) {
        target.style.cursor = hit ? 'pointer' : '';
      }
    });

    return () => {
      if (initialMap?.getTarget()) {
        initialMap.setTarget(undefined);
      }
    };
  }, [vectorSource]);

  useEffect(() => {
    if (!map) return;

    const updateMarkers = () => {
      const viewExtent = map.getView().calculateExtent(map.getSize());
      const visibleCoordinates = locations
        .filter(({ lat, lon, category, elevation, slug }) => {
          const projectedCoord = fromLonLat([lon, lat]);
          const isCategorySelected = selectedCategories.length === 0 || selectedCategories.includes(category);

          return (
            viewExtent[0] <= projectedCoord[0] &&
            viewExtent[2] >= projectedCoord[0] &&
            viewExtent[1] <= projectedCoord[1] &&
            viewExtent[3] >= projectedCoord[1] &&
            isCategorySelected &&
            elevation >= elevationThreshold
          );
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 25);

      vectorSource.clear();

      visibleCoordinates.forEach(({ lat, lon, category, title, slug }) => {
        const marker = new Feature({
          geometry: new Point(fromLonLat([lon, lat])),
        });

        marker.set('slug', slug);

        marker.setStyle(
          new Style({
            image: new Icon({
              src: `data:image/svg+xml;utf8,${encodeURIComponent(category.icon)}`,
              scale: 1.5,
              anchor: [0.5, 1],
            }),
            text: new Text({
              text: title,
              font: '17px sans-serif',
              fill: new Fill({ color: 'black' }),
              stroke: new Stroke({
                color: 'white',
                width: 5,
              }),
              offsetY: 25,
            }),
          })
        );

        vectorSource.addFeature(marker);
      });
    };

    updateMarkers();
    map.on('moveend', updateMarkers);
    map.getView().on('change:resolution', updateMarkers);

    return () => {
      map.un('moveend', updateMarkers);
      map.getView().un('change:resolution', updateMarkers);
    };
  }, [map, vectorSource, selectedCategories, elevationThreshold, locations]);

  return {
    mapRef,
    vectorSource,
    locationDetails,
    popupVisible,
    setPopupVisible,
  };
};

export default useFilteredMap;
