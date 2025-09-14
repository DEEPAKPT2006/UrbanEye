import Image from 'next/image';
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
import { leaderboardData } from '@/lib/data';
import { Trophy } from 'lucide-react';

export default function LeaderboardPage() {
  const getRankBadge = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return rank;
  };

  return (
    <>
      <PageHeader
        title="Reporter Leaderboard"
        description="Celebrating our most active and impactful community members."
      />
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-500" />
            Top Reporters
          </CardTitle>
          <CardDescription>
            Points are awarded for reporting issues and for confirmed resolutions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Rank</TableHead>
                <TableHead>Reporter</TableHead>
                <TableHead className="text-right">Points</TableHead>
                <TableHead className="hidden md:table-cell text-right">
                  Issues Reported
                </TableHead>
                <TableHead className="hidden md:table-cell text-right">
                  Resolved
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaderboardData.map((entry) => (
                <TableRow key={entry.rank}>
                  <TableCell className="font-bold text-lg">
                    {getRankBadge(entry.rank)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Image
                        src={entry.reporter.avatar}
                        alt={entry.reporter.name}
                        width={40}
                        height={40}
                        className="rounded-full"
                        data-ai-hint="person"
                      />
                      <span className="font-medium">{entry.reporter.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-semibold text-primary">
                    {entry.points}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-right">
                    {entry.issuesReported}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-right">
                    <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                      {entry.issuesResolved}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
