import type { Timestamp } from 'firebase/firestore';

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  minutes: number;
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  minutes: number;
  category: 'Re-socialise' | 'Introspection & Self-Discovery' | 'Personal Learning';
  imageId: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  activityId: string;
  activityName: string;
  minutesEarned: number;
  completedAt: Timestamp;
}

export interface MoodEntry {
    id: string;
    userId: string;
    mood: number;
    gratitude: string;
    createdAt: Timestamp;
}
