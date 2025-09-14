'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Info } from 'lucide-react';

export default function MapPage() {
  return (
    <>
      <PageHeader
        title="Live Issue Map"
        description="View real-time reports from your community."
      />
      <Card>
        <CardContent className="p-8 flex flex-col items-center justify-center min-h-[400px] text-center">
            <Info className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">Map Feature Coming Soon</h3>
          <p className="text-muted-foreground">The interactive map feature is under development.</p>
        </CardContent>
      </Card>
    </>
  );
}
