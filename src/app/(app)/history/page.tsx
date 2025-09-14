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
import { historyData, nearbyIssuesData } from '@/lib/data';
import type { HistoryEntry } from '@/lib/types';

export default function HistoryPage() {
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
        {issues.map((entry) => (
          <TableRow key={entry.id}>
            <TableCell className="font-mono text-muted-foreground">{entry.id}</TableCell>
            <TableCell className="font-medium">{entry.description}</TableCell>
            <TableCell>{entry.category}</TableCell>
            <TableCell>{entry.dateReported}</TableCell>
            <TableCell className="text-right">
              {getStatusBadge(entry.status)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <>
      <PageHeader
        title="My Issues"
        description="Track the status of all your reported issues."
      />
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>My Reported Issues</CardTitle>
            <CardDescription>
              A log of all issues you have reported.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <IssueTable issues={historyData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Nearby Issues</CardTitle>
            <CardDescription>
              Issues reported by others in your vicinity.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <IssueTable issues={nearbyIssuesData} />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
