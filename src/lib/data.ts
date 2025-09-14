import type { HistoryEntry } from './types';

export const responseTimeData = [
  { category: 'Potholes', time: 24 },
  { category: 'Streetlights', time: 18 },
  { category: 'Graffiti', time: 36 },
  { category: 'Trash', time: 12 },
  { category: 'Broken Signals', time: 8 },
];

export const resolutionRateData = [
  { date: 'Jan', resolved: 78, reported: 100 },
  { date: 'Feb', resolved: 85, reported: 110 },
  { date: 'Mar', resolved: 90, reported: 120 },
  { date: 'Apr', resolved: 88, reported: 115 },
  { date: 'May', resolved: 92, reported: 125 },
  { date: 'Jun', resolved: 95, reported: 130 },
];

export const historyData: HistoryEntry[] = [
  {
    id: 'CIV-00124',
    description: 'Large pothole on Elm Street',
    category: 'Potholes',
    dateReported: '2024-06-28',
    status: 'Resolved',
    lat: 40.7128,
    lng: -74.0060,
  },
  {
    id: 'CIV-00123',
    description: 'Flickering streetlight at Oak & 1st',
    category: 'Streetlights',
    dateReported: '2024-06-27',
    status: 'In Progress',
    lat: 40.7145,
    lng: -74.0082,
  },
  {
    id: 'CIV-00122',
    description: 'Graffiti on park bench',
    category: 'Graffiti',
    dateReported: '2024-06-27',
    status: 'Pending',
    lat: 40.7100,
    lng: -74.0050,
  },
  {
    id: 'CIV-00121',
    description: 'Overflowing trash can at bus stop',
    category: 'Trash',
    dateReported: '2024-06-26',
    status: 'Resolved',
    lat: 40.7152,
    lng: -74.0071,
  },
  {
    id: 'CIV-00120',
    description: 'Broken pedestrian signal at Main & 3rd',
    category: 'Broken Signals',
    dateReported: '2024-06-25',
    status: 'Resolved',
    lat: 40.7111,
    lng: -74.0099,
  },
];

export const nearbyIssuesData: HistoryEntry[] = [
  {
    id: 'CIV-00125',
    description: 'Damaged sidewalk on Maple Ave',
    category: 'Sidewalks',
    dateReported: '2024-06-29',
    status: 'Pending',
    lat: 40.7163,
    lng: -74.0045,
  },
  {
    id: 'CIV-00119',
    description: 'Abandoned vehicle on Pine Street',
    category: 'Vehicles',
    dateReported: '2024-06-24',
    status: 'In Progress',
    lat: 40.7095,
    lng: -74.0110,
  },
  {
    id: 'CIV-00118',
    description: 'Loud noise complaint near downtown',
    category: 'Noise',
    dateReported: '2024-06-23',
    status: 'Resolved',
    lat: 40.7188,
    lng: -74.0088,
  },
];
