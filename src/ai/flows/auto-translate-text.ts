'use server';

/**
 * @fileOverview This file defines a Genkit flow for automatically translating text content.
 *
 * - autoTranslateText - A function that translates input text to a specified language.
 * - AutoTranslateTextInput - The input type for the autoTranslateText function.
 * - AutoTranslateTextOutput - The return type for the autoTranslateText function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AutoTranslateTextInputSchema = z.object({
  text: z.string().describe('The text to translate.'),
  targetLanguage: z.string().describe('The target language for the translation.'),
});

export type AutoTranslateTextInput = z.infer<typeof AutoTranslateTextInputSchema>;

const AutoTranslateTextOutputSchema = z.object({
  translatedText: z.string().describe('The translated text.'),
});

export type AutoTranslateTextOutput = z.infer<typeof AutoTranslateTextOutputSchema>;

export async function autoTranslateText(input: AutoTranslateTextInput): Promise<AutoTranslateTextOutput> {
  return autoTranslateTextFlow(input);
}

const translatePrompt = ai.definePrompt({
  name: 'translatePrompt',
  input: { schema: AutoTranslateTextInputSchema },
  output: { schema: AutoTranslateTextOutputSchema },
  prompt: `Translate the following text to {{targetLanguage}}:\n\n{{text}}`,
});

const autoTranslateTextFlow = ai.defineFlow(
  {
    name: 'autoTranslateTextFlow',
    inputSchema: AutoTranslateTextInputSchema,
    outputSchema: AutoTranslateTextOutputSchema,
  },
  async input => {
    const { output } = await translatePrompt(input);
    return output!;
  }
);
