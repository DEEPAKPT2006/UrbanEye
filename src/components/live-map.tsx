'use client';

import 'leaflet/dist/leaflet.css';
import L, { Icon } from 'leaflet';
import { useEffect, useRef } from 'react';
import { historyData, nearbyIssuesData } from '@/lib/data';
import type { HistoryEntry } from '@/lib/types';

// This is to fix the default icon issue with Leaflet in React
const defaultIcon = new Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  shadowSize: [41, 41],
});

// Create a custom icon for the new issue
const newIssueIcon = new Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  shadowSize: [41, 41],
  className: 'blinking-marker', // You can add custom CSS for this
});


export default function LiveMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (mapRef.current && !mapInstanceRef.current) {
        let position: [number, number] = [40.7128, -74.006]; // Default to NYC
        let zoom = 13;

        const newIssueLocationStr = localStorage.getItem('newIssueLocation');
        const popupShown = sessionStorage.getItem('newIssuePopupShown');
        
        if (newIssueLocationStr) {
            const newIssueLocation = JSON.parse(newIssueLocationStr);
            position = [newIssueLocation.lat, newIssueLocation.lng];
            zoom = 16;
        }

      const map = L.map(mapRef.current).setView(position, zoom);
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);
      
      const userReportedIssues = JSON.parse(localStorage.getItem('userReportedIssues') || '[]') as HistoryEntry[];
      const allIssues: HistoryEntry[] = [...historyData, ...nearbyIssuesData, ...userReportedIssues];

      allIssues.forEach(issue => {
        if (issue.lat && issue.lng) {
          L.marker([issue.lat, issue.lng], { icon: defaultIcon })
            .addTo(map)
            .bindPopup(
              `<div class="font-sans">
                  <h4 class="font-bold">${issue.category}</h4>
                  <p>${issue.description}</p>
                  <p class="text-sm text-gray-500">Status: ${issue.status}</p>
              </div>`
            );
        }
      });
      
      if (newIssueLocationStr) {
        const newIssueLocation = JSON.parse(newIssueLocationStr);
        const marker = L.marker([newIssueLocation.lat, newIssueLocation.lng], { icon: newIssueIcon })
          .addTo(map)
          .bindPopup(
            `<div class="font-sans">
                <h4 class="font-bold">New Issue Location</h4>
                <p>Location from your recent report.</p>
            </div>`
          );

        if (!popupShown) {
            marker.openPopup();
            sessionStorage.setItem('newIssuePopupShown', 'true');
        }
      }
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []); 

  return <div ref={mapRef} className="h-full w-full rounded-lg" />;
}
    