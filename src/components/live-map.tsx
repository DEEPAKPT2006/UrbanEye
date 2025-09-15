'use client';

import 'leaflet/dist/leaflet.css';
import L, { Icon } from 'leaflet';
import { useEffect, useRef } from 'react';
import { historyData, nearbyIssuesData } from '@/lib/data';
import type { HistoryEntry } from '@/lib/types';

// This is to fix the default icon issue with Leaflet in React
const customIcon = new Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  shadowSize: [41, 41],
});

export default function LiveMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    // Only initialize the map if the ref is available and a map instance doesn't exist
    if (mapRef.current && !mapInstanceRef.current) {
      const position: [number, number] = [40.7128, -74.006]; // Default to NYC
      const map = L.map(mapRef.current).setView(position, 13);
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      const allIssues = [...historyData, ...nearbyIssuesData];

      allIssues.forEach((issue: HistoryEntry) => {
        L.marker([issue.lat, issue.lng], { icon: customIcon })
          .addTo(map)
          .bindPopup(
            `<div class="font-sans">
                <h4 class="font-bold">${issue.category}</h4>
                <p>${issue.description}</p>
                <p class="text-xs text-gray-500">Status: ${issue.status}</p>
            </div>`
          );
      });
    }

    // Cleanup function to destroy the map instance when the component unmounts
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []); // Empty dependency array ensures this effect runs only once

  return <div ref={mapRef} className="h-full w-full rounded-lg" />;
}