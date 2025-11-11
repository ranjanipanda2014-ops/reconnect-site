'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { validateGratitudeEntry } from '@/ai/flows/validate-gratitude-entry';
import { Loader2, Sparkles } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const moodSchema = z.object({
  mood: z.array(z.number()).min(1),
  gratitude: z.string().min(10, {
    message: 'Gratitude entry must be at least 10 characters.',
  }),
});

const moodEmojis = ['😔', '😕', '😐', '🙂', '😊'];

export default function MoodPage() {
  const [loading, setLoading] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof moodSchema>>({
    resolver: zodResolver(moodSchema),
    defaultValues: {
      mood: [3],
      gratitude: '',
    },
  });

  async function onSubmit(values: z.infer<typeof moodSchema>) {
    setLoading(true);
    setAiFeedback(null);
    try {
      // 1. Validate with GenAI
      const validationResult = await validateGratitudeEntry({
        gratitudeEntry: values.gratitude,
      });

      if (!validationResult.isValid) {
        setAiFeedback(validationResult.reason);
        toast({
            variant: 'destructive',
            title: 'Entry Needs Improvement',
            description: 'Please review the feedback and revise your gratitude entry.',
        });
        setLoading(false);
        return;
      }
      
      // 2. If valid, submit to Firestore (not implemented in this step)
      console.log('Submission values:', {
        mood: values.mood[0],
        gratitude: values.gratitude,
      });

      toast({
        title: 'Entry Submitted!',
        description: 'Thank you for taking the time to reflect.',
      });
      form.reset();

    } catch (error) {
      console.error('Submission error:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem with your submission.',
      });
    } finally {
      setLoading(false);
    }
  }

  const moodValue = form.watch('mood')[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">Daily Mood</h1>
        <p className="text-muted-foreground">
          Take a moment for yourself. How are you feeling today?
        </p>
      </div>
      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>Your Daily Check-in</CardTitle>
              <CardDescription>
                Record your mood and something you're grateful for.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <FormField
                control={form.control}
                name="mood"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      How would you rate your mood?
                      <span className="ml-4 text-5xl">{moodEmojis[field.value[0]-1]}</span>
                    </FormLabel>
                    <FormControl>
                      <Slider
                        min={1}
                        max={5}
                        step={1}
                        onValueChange={(value) => field.onChange(value)}
                        defaultValue={field.value}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gratitude"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What are you grateful for today?</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Today, I am grateful for..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {aiFeedback && (
                 <Alert>
                    <Sparkles className="h-4 w-4" />
                    <AlertTitle>Suggestion from AI</AlertTitle>
                    <AlertDescription>
                        {aiFeedback}
                    </AlertDescription>
                </Alert>
              )}
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit Entry
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
