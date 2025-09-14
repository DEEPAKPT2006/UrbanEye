import type { LeaderboardEntry } from './types';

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
