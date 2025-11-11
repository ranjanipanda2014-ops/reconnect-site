import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Clock, Smile } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { activities } from '@/lib/activities';

export default function DashboardPage() {

  const heroImage = PlaceHolderImages.find(img => img.id === 'dashboard-hero');
  const featuredActivities = activities.slice(0, 3);
  const activityImages = PlaceHolderImages.filter(img => featuredActivities.some(a => a.imageId === img.id));

  return (
    <div className="flex flex-col gap-6">
      <Card className="overflow-hidden">
        <div className="relative h-48 w-full">
            {heroImage && (
                <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                layout="fill"
                objectFit="cover"
                data-ai-hint={heroImage.imageHint}
                />
            )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <h1 className="font-headline text-4xl font-bold text-white">
              Welcome Back
            </h1>
            <p className="text-lg text-white/90 font-body">
              Ready to invest in yourself today?
            </p>
          </div>
        </div>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Minutes</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Coming Soon</div>
            <p className="text-xs text-muted-foreground">
              Your earned time for social media
            </p>
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                    <Smile className="text-primary"/>
                    Daily Mood
                </CardTitle>
                <CardDescription>
                    Take a moment to check in with yourself.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p>How are you feeling today?</p>
            </CardContent>
            <CardFooter>
                 <Link href="/mood" passHref legacyBehavior>
                    <Button asChild className="w-full">
                        <a>
                        Record Today's Mood <ArrowRight className="ml-2 h-4 w-4" />
                        </a>
                    </Button>
                </Link>
            </CardFooter>
        </Card>
      </div>

      <div>
        <h2 className="font-headline text-2xl font-semibold mb-4">Featured Activities</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredActivities.map(activity => {
                const image = activityImages.find(img => img.id === activity.imageId);
                return (
                    <Card key={activity.id} className="overflow-hidden">
                         {image && (
                            <div className="relative h-40 w-full">
                                <Image
                                src={image.imageUrl}
                                alt={image.description}
                                layout="fill"
                                objectFit="cover"
                                data-ai-hint={image.imageHint}
                                />
                            </div>
                        )}
                        <CardHeader>
                            <CardTitle className="font-headline">{activity.name}</CardTitle>
                            <CardDescription className="flex items-center gap-2 pt-1"><Clock className="h-4 w-4" /> {activity.minutes} minutes</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{activity.description}</p>
                        </CardContent>
                        <CardFooter>
                             <Link href="/activities" passHref legacyBehavior>
                                <Button asChild variant="secondary" className="w-full">
                                    <a>
                                    View Activity <ArrowRight className="ml-2 h-4 w-4" />
                                    </a>
                                </Button>
                            </Link>
                        </CardFooter>
                    </Card>
                )
            })}
        </div>
      </div>
    </div>
  );
}
