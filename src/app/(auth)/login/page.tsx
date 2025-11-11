'use client';

import { useAuth, useUser } from '@/firebase';
import {
  doc,
  getDoc,
  serverTimestamp,
  type Firestore,
} from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  type Auth,
} from 'firebase/auth';

import { Button } from '@/components/ui/button';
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
import { Input } from '@/components/ui/input';
import { Leaf, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';

const loginSchema = z.object({
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters.' }),
});

async function handleUserDoc(
  firestore: Firestore,
  user: any,
  router: any,
  toast: any
) {
  const userDocRef = doc(firestore, 'users', user.uid);
  try {
    const userDoc = await getDoc(userDocRef);
    if (!userDoc.exists()) {
      setDocumentNonBlocking(
        userDocRef,
        {
          id: user.uid,
          email: user.email,
          username: user.email, // Initially set username to email
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );
    }
    router.replace('/dashboard');
  } catch (error) {
    console.error('Error checking or creating user document:', error);
    toast({
      variant: 'destructive',
      title: 'Could not set up user profile.',
      description: 'There was a problem initializing your user data.',
    });
  }
}

export default function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  useEffect(() => {
    if (!isUserLoading && user && firestore) {
      handleUserDoc(firestore, user, router, toast);
    }
  }, [user, isUserLoading, firestore, router, toast]);

  const handleAuthAction = async (values: z.infer<typeof loginSchema>) => {
    if (!auth) {
      toast({
        variant: 'destructive',
        title: 'Authentication service not available.',
        description: 'Please try again later.',
      });
      return;
    }
    setIsSigningIn(true);
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(
          auth,
          values.email,
          values.password
        );
      } else {
        await signInWithEmailAndPassword(auth, values.email, values.password);
      }
      // The useEffect will handle redirection and doc creation on user state change.
    } catch (error: any) {
      let title = 'Authentication Error';
      let description = 'An unexpected error occurred. Please try again.';

      switch (error.code) {
        case 'auth/invalid-credential':
          title = 'Login Failed';
          description = 'The email or password you entered is incorrect.';
          break;
        case 'auth/email-already-in-use':
          title = 'Sign Up Failed';
          description =
            'An account with this email address already exists. Please sign in instead.';
          break;
        case 'auth/weak-password':
            title = 'Sign Up Failed';
            description = 'The password is too weak. Please choose a stronger password.';
            break;
        default:
          console.error('Firebase Auth Error:', error);
          break;
      }
      toast({
        variant: 'destructive',
        title: title,
        description: description,
      });
    } finally {
      setIsSigningIn(false);
    }
  };

  if (isUserLoading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm shadow-lg">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent">
            <Leaf className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl">
            {isSignUp ? 'Create an Account' : 'Welcome to Re-Connect'}
          </CardTitle>
          <CardDescription className="font-body">
            {isSignUp
              ? 'Enter your email and password to get started.'
              : 'Find your balance. Earn your time.'}
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleAuthAction)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="you@example.com"
                        {...field}
                        type="email"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="••••••••"
                        {...field}
                        type="password"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" disabled={isSigningIn} className="w-full">
                {isSigningIn && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {isSignUp ? 'Sign Up' : 'Sign In'}
              </Button>
              <Button
                type="button"
                variant="link"
                className="text-sm text-muted-foreground"
                onClick={() => setIsSignUp(!isSignUp)}
              >
                {isSignUp
                  ? 'Already have an account? Sign In'
                  : "Don't have an account? Sign Up"}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </main>
  );
}
