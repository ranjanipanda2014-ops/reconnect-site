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

// Mock data for demonstration purposes. In a real app, this would be fetched from Firestore.
const mockHistory = [
  {
    id: '1',
    activityName: 'Call a Friend',
    completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    minutesEarned: 15,
  },
  {
    id: '2',
    activityName: 'Meditate',
    completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    minutesEarned: 10,
  },
  {
    id: '3',
    activityName: 'Read a Book',
    completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    minutesEarned: 25,
  },
  {
    id: '4',
    activityName: 'Go for a Nature Walk',
    completedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    minutesEarned: 30,
  },
];

export default function HistoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">Activity History</h1>
        <p className="text-muted-foreground">
          A log of all your completed activities.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Completed Activities</CardTitle>
          <CardDescription>
            Here is a list of all the mindful activities you have completed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Activity</TableHead>
                <TableHead>Date Completed</TableHead>
                <TableHead className="text-right">Minutes Earned</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockHistory.length > 0 ? (
                mockHistory.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">
                      {item.activityName}
                    </TableCell>
                    <TableCell>
                      {item.completedAt.toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      {item.minutesEarned}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="text-center">
                    You haven't completed any activities yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
