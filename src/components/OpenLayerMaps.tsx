import React, { useEffect, useRef } from 'react';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import { fromLonLat, toLonLat } from 'ol/proj';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import { Feature } from 'ol';
import Point from 'ol/geom/Point';
import { Style, Icon } from 'ol/style';
import 'ol/ol.css';
import Translate from 'ol/interaction/Translate';
import Collection from 'ol/Collection';

interface OpenLayersMapProps {
  latitude: number | null;
  longitude: number | null;
  setLatitude: (lat: number | null) => void;
  setLongitude: (lon: number | null) => void;
}

const OpenLayersMap: React.FC<OpenLayersMapProps> = ({ latitude, longitude, setLatitude, setLongitude }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapRefInstance = useRef<Map | null>(null);
  const vectorSourceRef = useRef<VectorSource | null>(null);
  const markerRef = useRef<Feature | null>(null); // Reference to the marker

  useEffect(() => {
    if (mapRef.current) {
      vectorSourceRef.current = new VectorSource();
      const map = new Map({
        target: mapRef.current,
        layers: [
          new TileLayer({
            source: new OSM(),
          }),
          new VectorLayer({
            source: vectorSourceRef.current,
          }),
        ],
        view: new View({
          center: fromLonLat([85.320000, 27.710000]), // Default view
          zoom: 6,
        }),
      });

      mapRefInstance.current = map;

      map.on('click', (event) => {
        const coordinates = toLonLat(event.coordinate);
        addMarker(coordinates);
      });

      return () => {
        map.setTarget(undefined);
      };
    }
  }, []);

  useEffect(() => {
    if (latitude !== null && longitude !== null && mapRefInstance.current) {
      const newCenter = fromLonLat([longitude, latitude]);
      mapRefInstance.current.getView().setCenter(newCenter);

      // Move or add a marker to the new coordinates
      addMarker([longitude, latitude]);
    }
  }, [latitude, longitude]);

  const addMarker = (coordinates: number[]) => {
    // Remove existing marker if present
    if (markerRef.current) {
      vectorSourceRef.current?.removeFeature(markerRef.current);
    }

    // Create a new marker feature
    markerRef.current = new Feature({
      geometry: new Point(fromLonLat(coordinates)),
    });

    markerRef.current.setStyle(new Style({
      image: new Icon({
        src: 'https://openlayers.org/en/latest/examples/data/icon.png',
        scale: 1,
      }),
    }));

    vectorSourceRef.current?.addFeature(markerRef.current);

    // Update parent component's state
    setLatitude(coordinates[1]);
    setLongitude(coordinates[0]);

    // Add drag functionality to marker
    const dragInteraction = new Translate({
      features: new Collection([markerRef.current]),
    });

    if (mapRefInstance.current) {
      mapRefInstance.current.addInteraction(dragInteraction);
    }

    dragInteraction.on('translateend', () => {
      const geom = markerRef.current?.getGeometry();
      if (geom instanceof Point) {
        const coords = toLonLat(geom.getCoordinates());
        setLatitude(coords[1]);
        setLongitude(coords[0]);
      }
    });
  };

  return <div ref={mapRef} style={{ width: '100%', height: '400px' }} tabIndex={0}></div>;
};

export default OpenLayersMap;
