import type { HistoryEntry, LeaderboardEntry } from './types';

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

export const leaderboardData: LeaderboardEntry[] = [
  {
    rank: 1,
    reporter: { name: 'Alice Johnson', avatar: 'https://picsum.photos/seed/1/40/40' },
    points: 1250,
    issuesReported: 42,
    issuesResolved: 38,
  },
  {
    rank: 2,
    reporter: { name: 'Bob Williams', avatar: 'https://picsum.photos/seed/2/40/40' },
    points: 1180,
    issuesReported: 39,
    issuesResolved: 35,
  },
  {
    rank: 3,
    reporter: { name: 'Charlie Brown', avatar: 'https://picsum.photos/seed/3/40/40' },
    points: 1050,
    issuesReported: 35,
    issuesResolved: 30,
  },
  {
    rank: 4,
    reporter: { name: 'Diana Miller', avatar: 'https://picsum.photos/seed/4/40/40' },
    points: 980,
    issuesReported: 32,
    issuesResolved: 28,
  },
  {
    rank: 5,
    reporter: { name: 'Ethan Davis', avatar: 'https://picsum.photos/seed/5/40/40' },
    points: 920,
    issuesReported: 30,
    issuesResolved: 25,
  },
];

export const historyData: HistoryEntry[] = [
  {
    id: 'CIV-00124',
    description: 'Large pothole on Elm Street',
    category: 'Potholes',
    dateReported: '2024-06-28',
    status: 'Resolved',
  },
  {
    id: 'CIV-00123',
    description: 'Flickering streetlight at Oak & 1st',
    category: 'Streetlights',
    dateReported: '2024-06-27',
    status: 'In Progress',
  },
  {
    id: 'CIV-00122',
    description: 'Graffiti on park bench',
    category: 'Graffiti',
    dateReported: '2024-06-27',
    status: 'Pending',
  },
  {
    id: 'CIV-00121',
    description: 'Overflowing trash can at bus stop',
    category: 'Trash',
    dateReported: '2024-06-26',
    status: 'Resolved',
  },
  {
    id: 'CIV-00120',
    description: 'Broken pedestrian signal at Main & 3rd',
    category: 'Broken Signals',
    dateReported: '2024-06-25',
    status: 'Resolved',
  },
];
