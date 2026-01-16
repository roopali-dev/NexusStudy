// Implemented predictive search bar functionality using Genkit flow.

'use server';

/**
 * @fileOverview Implements a predictive search bar that suggests book titles and authors based on user search history and popular searches.
 *
 * - predictiveSearch - A function that handles the predictive search functionality.
 * - PredictiveSearchInput - The input type for the predictiveSearch function.
 * - PredictiveSearchOutput - The return type for the predictiveSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictiveSearchInputSchema = z.object({
  searchTerm: z.string().describe('The search term entered by the user.'),
  searchHistory: z.array(z.string()).describe('The user search history.'),
  popularSearches: z.array(z.string()).describe('The list of popular searches.'),
});
export type PredictiveSearchInput = z.infer<typeof PredictiveSearchInputSchema>;

const PredictiveSearchOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('The list of suggested search terms.'),
});
export type PredictiveSearchOutput = z.infer<typeof PredictiveSearchOutputSchema>;

export async function predictiveSearch(input: PredictiveSearchInput): Promise<PredictiveSearchOutput> {
  return predictiveSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictiveSearchPrompt',
  input: {schema: PredictiveSearchInputSchema},
  output: {schema: PredictiveSearchOutputSchema},
  prompt: `You are a search assistant that provides suggestions for book titles and authors based on a user's search term, search history, and popular searches.

  Current search term: {{{searchTerm}}}
  Search history: {{#each searchHistory}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Popular searches: {{#each popularSearches}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Based on this information, provide a list of suggested search terms. Return the list as an array of strings.
  Do not include the current search term in the suggestions.
  The suggestions should be relevant to the current search term, search history, and popular searches.
  Limit the number of suggestions to 5.
  `, 
});

const predictiveSearchFlow = ai.defineFlow(
  {
    name: 'predictiveSearchFlow',
    inputSchema: PredictiveSearchInputSchema,
    outputSchema: PredictiveSearchOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      return output!;
    } catch (error) {
      console.error("Error fetching search suggestions:", error);
      // On error, return an empty list of suggestions to prevent crashing.
      return { suggestions: [] };
    }
  }
);
