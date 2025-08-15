'use server';

/**
 * @fileOverview An AI-powered explanation generation agent.
 *
 * - generateAiExplanation - A function that handles the generation of an AI explanation for a topic.
 * - GenerateAiExplanationInput - The input type for the generateAiExplanation function.
 * - GenerateAiExplanationOutput - The return type for the generateAiExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAiExplanationInputSchema = z.object({
  topicContent: z.string().describe('The content of the topic to be explained.'),
  language: z.enum(['Bangla', 'English']).describe('The language for the explanation.'),
  mode: z
    .enum(['teacher', 'fun', 'simple'])
    .describe('The mode of explanation.'),
});
export type GenerateAiExplanationInput = z.infer<
  typeof GenerateAiExplanationInputSchema
>;

const GenerateAiExplanationOutputSchema = z.object({
  explanation: z.string().describe('The generated AI explanation.'),
});
export type GenerateAiExplanationOutput = z.infer<
  typeof GenerateAiExplanationOutputSchema
>;

export async function generateAiExplanation(
  input: GenerateAiExplanationInput
): Promise<GenerateAiExplanationOutput> {
  return generateAiExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAiExplanationPrompt',
  input: {schema: GenerateAiExplanationInputSchema},
  output: {schema: GenerateAiExplanationOutputSchema},
  prompt: `You are an AI assistant helping a student understand a topic. Your task is to explain the provided content in a specific style.

Topic Content:
"{{{topicContent}}}"

Please explain this content in {{language}}.

Your explanation style should be:
{{#if isTeacher}}
Like a knowledgeable and patient teacher. Be structured, clear, and comprehensive.
{{/if}}
{{#if isFun}}
In a fun, engaging, and creative way, using analogies and real-world examples.
{{/if}}
{{#if isSimple}}
In the simplest way possible, using easy-to-understand language for someone who is new to the topic.
{{/if}}
`,
});

const generateAiExplanationFlow = ai.defineFlow(
  {
    name: 'generateAiExplanationFlow',
    inputSchema: GenerateAiExplanationInputSchema,
    outputSchema: GenerateAiExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt({
        ...input,
        isTeacher: input.mode === 'teacher',
        isFun: input.mode === 'fun',
        isSimple: input.mode === 'simple',
    });
    return output!;
  }
);
