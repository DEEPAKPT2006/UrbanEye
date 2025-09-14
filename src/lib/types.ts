export type StatCardData = {
  title: string;
  value: string;
  change: string;
  icon: React.ElementType;
};

export type LeaderboardEntry = {
  rank: number;
  reporter: {
    name: string;
    avatar: string;
  };
  points: number;
  issuesReported: number;
  issuesResolved: number;
};

export type HistoryEntry = {
  id: string;
  description: string;
  category: string;
  dateReported: string;
  status: 'Resolved' | 'In Progress' | 'Pending';
};
