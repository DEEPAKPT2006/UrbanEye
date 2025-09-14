'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';
import dynamic from 'next/dynamic';
import { useMemo } from 'react';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import type { HistoryEntry } from '@/lib/types';
import { historyData, nearbyIssuesData } from '@/lib/data';

const allIssues = [...historyData, ...nearbyIssuesData];

const getIcon = (status: HistoryEntry['status']) => {
  const color = {
    Resolved: '#2ECC71', // Soft Green
    'In Progress': '#3498DB', // Deep Sky Blue
    Pending: '#F1C40F', // Yellow
  }[status];

  return new Icon({
    iconUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32"><path fill="${color}" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

const LeafletMap = () => {
    const position: [number, number] = [40.7128, -74.006];
    return (
        <MapContainer
            center={position}
            zoom={14}
            scrollWheelZoom={true}
            className="h-[600px] w-full rounded-md z-0"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {allIssues.map((issue) => (
                <Marker
                    key={issue.id}
                    position={[issue.lat, issue.lng]}
                    icon={getIcon(issue.status)}
                >
                    <Popup>
                        <div className="space-y-1">
                            <h4 className="font-bold">{issue.description}</h4>
                            <p className="text-sm">
                                <span className="font-semibold">Category:</span> {issue.category}
                            </p>
                            <p className="text-sm">
                                <span className="font-semibold">Status:</span> {issue.status}
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Reported on: {issue.dateReported}
                            </p>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
};


export default function MapPage() {
  const Map = useMemo(
    () =>
      dynamic(() => Promise.resolve(LeafletMap), {
        loading: () => <p className="p-4">A map is loading...</p>,
        ssr: false,
      }),
    []
  );

  return (
    <>
      <PageHeader
        title="Live Issue Map"
        description="View real-time reports from your community."
      />
      <Card>
        <CardContent className="p-0">
          <Map />
        </CardContent>
      </Card>
    </>
  );
}
