import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { activities } from '@/lib/activities';
import type { Activity } from '@/lib/types';
import { Clock } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const ActivityCard = ({ activity }: { activity: Activity }) => {
  const image = PlaceHolderImages.find((img) => img.id === activity.imageId);

  return (
    <Card className="flex h-full flex-col">
      {image && (
        <div className="relative h-48 w-full">
          <Image
            src={image.imageUrl}
            alt={image.description}
            layout="fill"
            objectFit="cover"
            className="rounded-t-lg"
            data-ai-hint={image.imageHint}
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-xl">{activity.name}</CardTitle>
        <CardDescription className="flex items-center gap-1 pt-1">
          <Clock className="h-4 w-4" />
          <span>Earn {activity.minutes} minutes</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground">
          {activity.description}
        </p>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Complete Activity</Button>
      </CardFooter>
    </Card>
  );
};

export default function ActivitiesPage() {
  const socialActivities = activities.filter(
    (a) => a.category === 'Re-socialise'
  );
  const selfActivities = activities.filter(
    (a) => a.category === 'Introspection & Self-Discovery'
  );
  const learningActivities = activities.filter(
    (a) => a.category === 'Personal Learning'
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">Activities</h1>
        <p className="text-muted-foreground">
          Complete an activity to earn time for social media.
        </p>
      </div>

      <Tabs defaultValue="social" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="social">Re-socialise</TabsTrigger>
          <TabsTrigger value="self">Introspection</TabsTrigger>
          <TabsTrigger value="learn">Learning</TabsTrigger>
        </TabsList>
        <TabsContent value="social">
          <div className="grid gap-6 pt-4 md:grid-cols-2 lg:grid-cols-3">
            {socialActivities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="self">
          <div className="grid gap-6 pt-4 md:grid-cols-2 lg:grid-cols-3">
            {selfActivities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="learn">
          <div className="grid gap-6 pt-4 md:grid-cols-2 lg:grid-cols-3">
            {learningActivities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
