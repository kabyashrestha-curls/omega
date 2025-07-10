"use client"
import React, { useEffect, useRef } from 'react';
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

interface MapSectionProps {
  latitude: number;
  longitude: number;
}

const MapSection: React.FC<MapSectionProps> = ({ latitude, longitude }) => {
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mapRef.current) return; // Ensure mapRef is defined before proceeding

    // Convert the latitude and longitude to OpenLayers coordinates
    const coordinates = fromLonLat([longitude, latitude]);

    // Create a marker feature at the given coordinates
    const marker = new Feature({
      geometry: new Point(coordinates),
    });

    console.log('Lat:', latitude, 'Lon:', longitude);


    // Style the marker with an icon
    marker.setStyle(
      new Style({
        image: new Icon({
          src: 'https://maps.google.com/mapfiles/ms/icons/red-dot.png', // ✅ Reliable icon
          anchor: [0.5, 1],
          scale: 1,
        }),
      })
    );
    

    // Create a vector source and layer for the marker
    const vectorSource = new VectorSource({
      features: [marker],
    });
    const markerLayer = new VectorLayer({
      source: vectorSource,
    });

    // Create the map
    const map = new Map({
      target: mapRef.current ?? undefined, // Use optional chaining to handle null
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
        markerLayer, // Add the marker layer to the map
      ],
      view: new View({
        center: coordinates,
        zoom: 12,
      }),
    });

    // Cleanup map on component unmount
    return () => {
      map.setTarget(undefined); // Use undefined instead of null
    };
  }, [latitude, longitude]);

  return (
    <div className="mb-5 px-7 bg-stone-200">
      <h2 className="text-xl font-bold text-slate-700">Map</h2>
      <div className="w-full h-[2px] bg-stone-300 mt-1 mb-4"></div>
      <div ref={mapRef} className="w-full h-64 "></div>
    </div>
  );
};

export default MapSection;
