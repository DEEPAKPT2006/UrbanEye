import { PageHeader } from '@/components/page-header';
import { StatCard } from '@/components/dashboard/stat-card';
import { ResponseTimeChart } from '@/components/dashboard/response-time-chart';
import { ResolutionRateChart } from '@/components/dashboard/resolution-rate-chart';
import { Button } from '@/components/ui/button';
import {
  TrendingUp,
  ClipboardCheck,
  Zap,
  Flag,
} from 'lucide-react';
import type { StatCardData } from '@/lib/types';
import Link from 'next/link';

const stats: StatCardData[] = [
  {
    title: 'Issues Reported',
    value: '1,284',
    change: '+20.1% from last month',
    icon: Flag,
  },
  {
    title: 'Resolution Rate',
    value: '92.8%',
    change: '+2.5% from last month',
    icon: ClipboardCheck,
  },
  {
    title: 'Avg. Response Speed',
    value: '18.4 hours',
    change: '-5% from last month',
    icon: Zap,
  },
  {
    title: 'Active Reporters',
    value: '+573',
    change: '+12.2% this month',
    icon: TrendingUp,
  },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Here's an overview of your community's civic engagement."
      >
        <Button asChild>
          <Link href="/report">Report an Issue</Link>
        </Button>
      </PageHeader>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>
      <div className="grid gap-4 mt-8 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <ResolutionRateChart />
        </div>
        <div className="lg:col-span-3">
          <ResponseTimeChart />
        </div>
      </div>
    </>
  );
}
