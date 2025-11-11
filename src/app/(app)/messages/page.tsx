import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { MessageSquare } from 'lucide-react';

export default function MessagesPage() {
  return (
    <div className="space-y-6">
       <div>
        <h1 className="font-headline text-3xl font-bold">Messages</h1>
        <p className="text-muted-foreground">
          Chat with your friends in real-time.
        </p>
      </div>
       <Card className="flex flex-col items-center justify-center p-12 text-center">
        <CardHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent">
                <MessageSquare className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-2xl">Coming Soon</CardTitle>
            <CardDescription>
                Real-time messaging is on its way.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground">
                Soon you'll be able to send and receive direct messages with your connections.
            </p>
        </CardContent>
       </Card>
    </div>
  );
}
