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
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Trash2 } from 'lucide-react';

export default function HistoryPage() {
  const [allIssues, setAllIssues] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    const userReportedIssues = JSON.parse(localStorage.getItem('userReportedIssues') || '[]') as HistoryEntry[];
    setAllIssues(userReportedIssues);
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

  const handleClearIssues = () => {
    localStorage.removeItem('userReportedIssues');
    localStorage.removeItem('newIssueLocation');
    sessionStorage.removeItem('newIssuePopupShown');
    setAllIssues([]);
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
        {issues.length > 0 ? (
            issues.map((entry) => (
            <TableRow key={entry.id}>
                <TableCell className="font-mono text-muted-foreground">{entry.id}</TableCell>
                <TableCell className="font-medium">{entry.description}</TableCell>
                <TableCell>{entry.category}</TableCell>
                <TableCell>{entry.dateReported}</TableCell>
                <TableCell className="text-right">
                {getStatusBadge(entry.status)}
                </TableCell>
            </TableRow>
            ))
        ) : (
            <TableRow>
                <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                    You have not reported any issues yet.
                </TableCell>
            </TableRow>
        )}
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
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>My Reported Issues</CardTitle>
              <CardDescription>
                A log of all issues you have reported.
              </CardDescription>
            </div>
            {allIssues.length > 0 && (
                 <AlertDialog>
                 <AlertDialogTrigger asChild>
                   <Button variant="outline" size="sm">
                     <Trash2 className="mr-2 h-4 w-4" />
                     Clear All Issues
                   </Button>
                 </AlertDialogTrigger>
                 <AlertDialogContent>
                   <AlertDialogHeader>
                     <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                     <AlertDialogDescription>
                       This action cannot be undone. This will permanently delete all your reported issues from your browser's storage.
                     </AlertDialogDescription>
                   </AlertDialogHeader>
                   <AlertDialogFooter>
                     <AlertDialogCancel>Cancel</AlertDialogCancel>
                     <AlertDialogAction onClick={handleClearIssues}>
                       Continue
                     </AlertDialogAction>
                   </AlertDialogFooter>
                 </AlertDialogContent>
               </AlertDialog>
            )}
          </CardHeader>
          <CardContent>
            <IssueTable issues={allIssues} />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
