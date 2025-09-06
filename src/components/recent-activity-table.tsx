import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { timeEntries } from '@/lib/data';

export default function RecentActivityTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>
          A log of the most recent time entries from your team.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Client</TableHead>
              <TableHead className="hidden sm:table-cell">Description</TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
              <TableHead className="text-right">Duration</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {timeEntries.map((entry) => (
              <TableRow key={entry.id}>
                <TableCell>
                  <div className="font-medium">{entry.client}</div>
                  <div className="hidden text-sm text-muted-foreground md:inline">
                    {entry.project}
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell max-w-xs truncate">{entry.description}</TableCell>
                <TableCell className="hidden md:table-cell">{entry.date}</TableCell>
                <TableCell className="text-right flex flex-col items-end">
                  <span>{entry.duration}</span>
                  {entry.isBillable ? (
                     <Badge variant="outline" className="mt-1 border-green-600 text-green-600">Billable</Badge>
                  ) : (
                     <Badge variant="secondary">Non-Billable</Badge>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
