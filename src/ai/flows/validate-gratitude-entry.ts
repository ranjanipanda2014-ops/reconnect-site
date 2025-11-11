'use server';

/**
 * @fileOverview Validates the quality of a user's gratitude entry using an LLM.
 *
 * - validateGratitudeEntry - A function that validates the gratitude entry.
 * - ValidateGratitudeEntryInput - The input type for the validateGratitudeEntry function.
 * - ValidateGratitudeEntryOutput - The return type for the validateGratitudeEntry function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateGratitudeEntryInputSchema = z.object({
  gratitudeEntry: z
    .string()
    .describe('The gratitude entry to validate.'),
});
export type ValidateGratitudeEntryInput = z.infer<typeof ValidateGratitudeEntryInputSchema>;

const ValidateGratitudeEntryOutputSchema = z.object({
  isValid: z
    .boolean()
    .describe('Whether the gratitude entry is valid or not.'),
  reason: z
    .string()
    .describe('The reason why the gratitude entry is not valid.'),
});
export type ValidateGratitudeEntryOutput = z.infer<typeof ValidateGratitudeEntryOutputSchema>;

export async function validateGratitudeEntry(
  input: ValidateGratitudeEntryInput
): Promise<ValidateGratitudeEntryOutput> {
  return validateGratitudeEntryFlow(input);
}

const validateGratitudeEntryPrompt = ai.definePrompt({
  name: 'validateGratitudeEntryPrompt',
  input: {schema: ValidateGratitudeEntryInputSchema},
  output: {schema: ValidateGratitudeEntryOutputSchema},
  prompt: `You are a friendly and encouraging AI assistant. Your purpose is to help users write more meaningful gratitude entries. A good entry is specific and contains some detail.

If the user's entry is very short or generic (e.g., "my family", "my job"), it is not valid. In this case, provide a kind and encouraging suggestion for how they could add more detail. Your feedback should feel supportive, not critical. For example, if they write "I am grateful for my cat", you could say "That's a lovely thought! To make it even more meaningful, you could add a specific detail, like 'I'm grateful for how my cat purrs when it sits on my lap.'".

If the entry has a reasonable amount of detail, it is valid.

Gratitude entry: {{{gratitudeEntry}}}

Based on this, is the gratitude entry valid? If not, provide a gentle suggestion for improvement.`,
});

const validateGratitudeEntryFlow = ai.defineFlow(
  {
    name: 'validateGratitudeEntryFlow',
    inputSchema: ValidateGratitudeEntryInputSchema,
    outputSchema: ValidateGratitudeEntryOutputSchema,
  },
  async input => {
    const {output} = await validateGratitudeEntryPrompt(input);
    return output!;
  }
);
