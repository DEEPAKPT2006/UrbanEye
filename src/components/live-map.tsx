'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { historyData, nearbyIssuesData } from '@/lib/data';
import type { HistoryEntry } from '@/lib/types';
import { Icon } from 'leaflet';

const customIcon = new Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  shadowSize: [41, 41],
});

export default function LiveMap() {
  const position: [number, number] = [40.7128, -74.006]; // Default to NYC
  const allIssues = [...historyData, ...nearbyIssuesData];

  return (
    <MapContainer
      center={position}
      zoom={13}
      scrollWheelZoom={true}
      className="h-full w-full rounded-lg"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {allIssues.map((issue: HistoryEntry) => (
        <Marker key={issue.id} position={[issue.lat, issue.lng]} icon={customIcon}>
          <Popup>
            <div className="font-sans">
                <h4 className="font-bold">{issue.category}</h4>
                <p>{issue.description}</p>
                <p className="text-xs text-gray-500">Status: {issue.status}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
