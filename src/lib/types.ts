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
