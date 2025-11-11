# **App Name**: Re-Connect: Mindful Minutes

## Core Features:

- User Authentication: Google Sign-In with Firebase Authentication, ensuring only users logged into Chrome can access the app.
- Activity Completion: Users engage in various activities (Re-socialise, Introspection & Self-Discovery, Personal Learning) to earn social media time. Store activity completions in Firestore and Redis.
- Minutes Tracking: Track user minutes using Upstash Redis database; read current minutes, increment upon activity completion, and display to the user.
- Friend Connections: Users can add, accept, decline, and remove friends, stored in Firestore. The feature integrates with messages.
- Real-time Messaging: Users can send and receive direct messages with friends via Firestore, featuring real-time updates and conversation threading.
- Daily Mood Questionnaire: Allows users to record their daily mood with additional info. LLM tool used to validate the quality of their gratitude entries.
- Personalized Activity History: Display a chronological log of completed activities fetched from Firestore, including minutes earned and activity details, with filtering options.

## Style Guidelines:

- Primary color: Pastel orange (#FFB347) evoking a sense of warmth and energy.
- Background color: Pastel beige (#F5F5DC), maintaining a light scheme and promoting clarity.
- Accent color: Pastel yellow (#FFFACD), offering a refreshing and inviting interface.
- Headline font: 'Belleza' (sans-serif) for headings and titles; it offers an artistic touch, with a slightly formal and design-oriented feel
- Body font: 'Alegreya' (serif) to display main body text; blends legibility and sophistication.
- Simple, outlined icons that align with the app's themes: community, self-improvement, and mindfulness.
- Clean layout and card based design for content; Focus on providing a distraction free experience for the user