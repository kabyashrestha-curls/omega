import React, { useEffect, useRef } from "react";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { fromLonLat } from "ol/proj";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import { Feature } from "ol";
import Point from "ol/geom/Point";
import { Style, Icon, Text, Fill, Stroke } from "ol/style";
import "ol/ol.css";

interface Marker {
  latitude: number;
  longitude: number;
  title: string;
  slug: string;
  imageUrl?: string;
}

interface OpenLayersMapProps {
  markers: Marker[];
}

const OpenLayersMap: React.FC<OpenLayersMapProps> = ({ markers }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<Map | null>(null);
  const vectorSourceRef = useRef<VectorSource | null>(null);

  useEffect(() => {
    if (mapRef.current) {
      console.log("Initializing map...");

      // Initialize vector source for markers
      vectorSourceRef.current = new VectorSource();

      // Initialize map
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
          center: fromLonLat([0, 0]), // Center the map to the world's center (longitude 0, latitude 0)
          zoom: 1, // Set a zoom level to show the whole world
          maxZoom: 19,
        }),
      });

      console.log("Map instance created:", map);

      mapInstanceRef.current = map;

      return () => {
        console.log("Cleaning up map instance...");
        map.setTarget(undefined); // Cleanup map instance on unmount
      };
    }
  }, []);

  useEffect(() => {
    if (vectorSourceRef.current) {
      console.log("Markers updated:", markers);

      // Clear existing markers
      vectorSourceRef.current.clear();
      console.log("Cleared existing markers.");

      // Add markers for activations
      markers.forEach((marker) => {
        const { latitude, longitude, title, slug, imageUrl } = marker;

        if (!latitude || !longitude) {
          console.warn(`Invalid marker coordinates for activation: ${title}`);
          return;
        }

        console.log(`Adding marker for activation: ${title}`, {
          latitude,
          longitude,
          slug,
          imageUrl,
        });

        const feature = new Feature({
          geometry: new Point(fromLonLat([latitude,longitude])), // Use correct coordinates directly
          title,
          slug,
        });

        // Use a default fallback image if no `imageUrl` is provided
        const defaultImageUrl = "https://openlayers.org/en/latest/examples/data/icon.png";

        feature.setStyle(
          new Style({
            image: new Icon({
              src: imageUrl || defaultImageUrl, // Fallback to default image
              scale: 0.5, // Adjust scale for better visibility
              anchor: [0.5, 1], // Anchor at the bottom center of the image
            }),
            text: new Text({
              text: title, // Add the title as text
              font: "12px Arial, sans-serif",
              fill: new Fill({ color: "#000" }), // Black text
              stroke: new Stroke({ color: "#fff", width: 2 }), // White outline for contrast
              offsetY: -35, // Increase spacing between title and marker
            }),
          })
        );

        vectorSourceRef.current?.addFeature(feature);
      });

      console.log(
        "Final list of features on the map:",
        vectorSourceRef.current.getFeatures()
      );
    }
  }, [markers]);

  return <div ref={mapRef} style={{ width: "100%", height: "400px" }}></div>;
};

export default OpenLayersMap;
