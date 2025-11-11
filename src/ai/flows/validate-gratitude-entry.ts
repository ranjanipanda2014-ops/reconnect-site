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
  prompt: `You are an AI assistant that validates the quality of gratitude entries. A valid gratitude entry should be thoughtful and meaningful. If the gratitude entry is not valid, explain why.

Gratitude entry: {{{gratitudeEntry}}}

Is the gratitude entry valid?`,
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
