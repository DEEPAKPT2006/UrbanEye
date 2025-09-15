'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';
import dynamic from 'next/dynamic';
import { useMemo } from 'react';

export default function MapPage() {
  const LiveMap = useMemo(
    () =>
      dynamic(() => import('@/components/live-map'), {
        loading: () => <p className="p-4 text-center">Loading map...</p>,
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
        <CardContent className="p-0 h-[600px]">
          <LiveMap />
        </CardContent>
      </Card>
    </>
  );
}
