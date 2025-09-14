export type StatCardData = {
  title: string;
  value: string;
  change: string;
  icon: React.ElementType;
};

export type HistoryEntry = {
  id: string;
  description: string;
  category: string;
  dateReported: string;
  status: 'Resolved' | 'In Progress' | 'Pending';
  lat: number;
  lng: number;
};
