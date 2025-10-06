'use server';

/**
 * @fileOverview An AI chatbot that answers user queries about digital products.
 *
 * - aiChatbotAnswersQueries - A function that handles the chatbot query and returns an answer.
 * - AiChatbotAnswersQueriesInput - The input type for the aiChatbotAnswersQueries function.
 * - AiChatbotAnswersQueriesOutput - The return type for the aiChatbotAnswersQueries function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiChatbotAnswersQueriesInputSchema = z.object({
  query: z.string().describe('The user query about digital products.'),
});
export type AiChatbotAnswersQueriesInput = z.infer<typeof AiChatbotAnswersQueriesInputSchema>;

const AiChatbotAnswersQueriesOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query.'),
});
export type AiChatbotAnswersQueriesOutput = z.infer<typeof AiChatbotAnswersQueriesOutputSchema>;

export async function aiChatbotAnswersQueries(input: AiChatbotAnswersQueriesInput): Promise<AiChatbotAnswersQueriesOutput> {
  return aiChatbotAnswersQueriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiChatbotAnswersQueriesPrompt',
  input: {schema: AiChatbotAnswersQueriesInputSchema},
  output: {schema: AiChatbotAnswersQueriesOutputSchema},
  prompt: `You are a helpful AI chatbot that answers user questions about digital products available on the site.

  You should provide helpful and informative answers to the user's questions.

  Question: {{{query}}}`,
});

const aiChatbotAnswersQueriesFlow = ai.defineFlow(
  {
    name: 'aiChatbotAnswersQueriesFlow',
    inputSchema: AiChatbotAnswersQueriesInputSchema,
    outputSchema: AiChatbotAnswersQueriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
