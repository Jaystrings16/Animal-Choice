'use server';

/**
 * @fileOverview Generates a personalized first aid tip for pets based on their breed, age, and health records.
 *
 * - generatePersonalizedFirstAidTip - A function that generates a personalized first aid tip.
 * - PersonalizedFirstAidTipInput - The input type for the generatePersonalizedFirstAidTip function.
 * - PersonalizedFirstAidTipOutput - The return type for the generatePersonalizedFirstAidTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedFirstAidTipInputSchema = z.object({
  breed: z.string().describe('The breed of the pet.'),
  age: z.number().describe('The age of the pet in years.'),
  healthRecords: z.string().describe('A summary of the pet\'s health records.'),
});
export type PersonalizedFirstAidTipInput = z.infer<
  typeof PersonalizedFirstAidTipInputSchema
>;

const PersonalizedFirstAidTipOutputSchema = z.object({
  tip: z.string().describe('A personalized first aid tip for the pet.'),
});
export type PersonalizedFirstAidTipOutput = z.infer<
  typeof PersonalizedFirstAidTipOutputSchema
>;

export async function generatePersonalizedFirstAidTip(
  input: PersonalizedFirstAidTipInput
): Promise<PersonalizedFirstAidTipOutput> {
  return personalizedFirstAidTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedFirstAidTipPrompt',
  input: {schema: PersonalizedFirstAidTipInputSchema},
  output: {schema: PersonalizedFirstAidTipOutputSchema},
  prompt: `You are an expert veterinarian providing first aid advice.

  Based on the pet's breed, age, and health records, provide a single, concise first aid tip.

  Breed: {{{breed}}}
  Age: {{{age}}} years
  Health Records: {{{healthRecords}}}

  First Aid Tip: `,
});

const personalizedFirstAidTipFlow = ai.defineFlow(
  {
    name: 'personalizedFirstAidTipFlow',
    inputSchema: PersonalizedFirstAidTipInputSchema,
    outputSchema: PersonalizedFirstAidTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
