'use server';

/**
 * @fileOverview AI-powered smart task suggestions flow.
 *
 * - getSmartTaskSuggestions - A function that generates task suggestions based on keywords and past activities.
 * - SmartTaskSuggestionsInput - The input type for the getSmartTaskSuggestions function.
 * - SmartTaskSuggestionsOutput - The return type for the getSmartTaskSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartTaskSuggestionsInputSchema = z.object({
  keywords: z
    .string()
    .describe('Keywords related to the task for which suggestions are needed.'),
  pastActivities: z
    .string()
    .describe(
      'A list of past activities or tasks performed by the user, as a string.'
    ),
});
export type SmartTaskSuggestionsInput = z.infer<
  typeof SmartTaskSuggestionsInputSchema
>;

const SmartTaskSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of suggested task descriptions.'),
});
export type SmartTaskSuggestionsOutput = z.infer<
  typeof SmartTaskSuggestionsOutputSchema
>;

export async function getSmartTaskSuggestions(
  input: SmartTaskSuggestionsInput
): Promise<SmartTaskSuggestionsOutput> {
  return smartTaskSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartTaskSuggestionsPrompt',
  input: {schema: SmartTaskSuggestionsInputSchema},
  output: {schema: SmartTaskSuggestionsOutputSchema},
  prompt: `You are an AI assistant designed to provide smart task suggestions for law firm employees based on their keywords and past activities.

  Given the following keywords and past activities, generate a list of 5 task suggestions.

  Keywords: {{{keywords}}}
  Past Activities: {{{pastActivities}}}

  Suggestions:`,
});

const smartTaskSuggestionsFlow = ai.defineFlow(
  {
    name: 'smartTaskSuggestionsFlow',
    inputSchema: SmartTaskSuggestionsInputSchema,
    outputSchema: SmartTaskSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
