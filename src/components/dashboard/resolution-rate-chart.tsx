'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  ResponsiveContainer,
} from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { resolutionRateData } from '@/lib/data';

const chartConfig = {
  reported: {
    label: 'Reported',
    color: 'hsl(var(--muted-foreground))',
  },
  resolved: {
    label: 'Resolved',
    color: 'hsl(var(--chart-2))',
  },
};

export function ResolutionRateChart() {
  return (
    <Card className="border-0 shadow-none">
      <CardHeader>
        <CardTitle>Resolution Rate</CardTitle>
        <CardDescription>
          Showing reported vs. resolved issues for the last 6 months
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <ResponsiveContainer>
            <AreaChart
              data={resolutionRateData}
              margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" strokeOpacity={0.5} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                fontSize={12}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Area
                dataKey="resolved"
                type="natural"
                fill="var(--color-resolved)"
                fillOpacity={0.4}
                stroke="var(--color-resolved)"
                stackId="a"
              />
              <Area
                dataKey="reported"
                type="natural"
                fill="var(--color-reported)"
                fillOpacity={0.3}
                stroke="var(--color-reported)"
                stackId="b"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
