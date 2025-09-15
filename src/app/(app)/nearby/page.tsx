'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { HistoryEntry } from '@/lib/types';
import { useEffect, useState } from 'react';

export default function NearbyIssuesPage() {
    const [nearbyIssues, setNearbyIssues] = useState<HistoryEntry[]>([]);

    useEffect(() => {
        // In a real app, you'd fetch this based on the user's location.
        // For now, we'll just show an empty list.
        setNearbyIssues([]);
      }, []);

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'resolved':
        return <Badge variant="secondary" className="bg-green-600/20 text-green-400">Resolved</Badge>;
      case 'in progress':
        return <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">In Progress</Badge>;
      case 'pending':
        return <Badge variant="secondary" className="bg-yellow-600/20 text-yellow-400">Pending</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const IssueTable = ({ issues }: { issues: HistoryEntry[] }) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Issue ID</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Date Reported</TableHead>
          <TableHead className="text-right">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {issues.length > 0 ? issues.map((entry) => (
          <TableRow key={entry.id}>
            <TableCell className="font-mono text-muted-foreground">{entry.id}</TableCell>
            <TableCell className="font-medium">{entry.description}</TableCell>
            <TableCell>{entry.category}</TableCell>
            <TableCell>{entry.dateReported}</TableCell>
            <TableCell className="text-right">
              {getStatusBadge(entry.status)}
            </TableCell>
          </TableRow>
        )) : (
            <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                    No nearby issues have been reported.
                </TableCell>
            </TableRow>
        )}
      </TableBody>
    </Table>
  );

  return (
    <>
      <PageHeader
        title="Nearby Issues"
        description="View issues reported by others in your community."
      />
      <Card>
        <CardHeader>
          <CardTitle>Community Reported Issues</CardTitle>
          <CardDescription>
            Issues reported by others in your vicinity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <IssueTable issues={nearbyIssues} />
        </CardContent>
      </Card>
    </>
  );
}
