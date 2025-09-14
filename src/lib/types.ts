export type StatCardData = {
  title: string;
  value: string;
  change: string;
  icon: React.ElementType;
};

export type Task = {
  id: string;
  title: string;
  location: string;
  items: { id: string; label: string; checked: boolean }[];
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
