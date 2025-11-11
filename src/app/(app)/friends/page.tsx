import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Users } from 'lucide-react';

export default function FriendsPage() {
  return (
    <div className="space-y-6">
       <div>
        <h1 className="font-headline text-3xl font-bold">Friends</h1>
        <p className="text-muted-foreground">
          Connect with friends and support each other's journey.
        </p>
      </div>
       <Card className="flex flex-col items-center justify-center p-12 text-center">
        <CardHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent">
                <Users className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-2xl">Coming Soon</CardTitle>
            <CardDescription>
                The ability to add, manage, and interact with friends is currently under construction.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground">
                We're working hard to bring you a great social experience. Stay tuned!
            </p>
        </CardContent>
       </Card>
    </div>
  );
}
