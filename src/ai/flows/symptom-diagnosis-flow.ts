
'use server';
/**
 * @fileOverview A pet symptom diagnosis AI flow.
 *
 * - diagnosePetSymptoms - A function that handles the pet symptom diagnosis process.
 * - DiagnosePetSymptomsInput - The input type for the diagnosePetSymptoms function.
 * - DiagnosePetSymptomsOutput - The return type for the diagnosePetSymptoms function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
const DiagnosePetSymptomsInputSchema = z.object({
  symptoms: z.string().min(10).describe("A detailed description of the pet's symptoms (min 10 characters)."),
  petType: z.enum(['Dog', 'Cat', 'Other']).describe("The type of pet (e.g., Dog, Cat)."),
  petAge: z.number().min(0).describe('The age of the pet in months.'),
  // Optional: petBreed: z.string().optional().describe("The breed of the pet, if known and relevant.")
});
export type DiagnosePetSymptomsInput = z.infer<typeof DiagnosePetSymptomsInputSchema>;

const DiagnosePetSymptomsOutputSchema = z.object({
  possibleDiagnoses: z.array(z.string()).describe('A list of possible diagnoses based on the symptoms. Should be concise.'),
  healthSuggestions: z.array(z.string()).describe('General health suggestions or home care advice if applicable. These are not treatments.'),
  nextSteps: z.array(z.string()).describe('Recommended next steps, such as monitoring, specific observations to make, or when to seek further help.'),
  vetRecommendation: z.string().describe("A clear recommendation on whether to see a vet, and how urgently (e.g., 'Monitor at home', 'See a vet within 24-48 hours', 'Seek immediate veterinary attention'). Prioritize safety."),
  disclaimer: z.string().default("This AI-generated information is not a substitute for professional veterinary advice. Always consult a qualified veterinarian for any health concerns or before making any decisions related to your pet's health.").describe("A standard disclaimer.")
});
export type DiagnosePetSymptomsOutput = z.infer<typeof DiagnosePetSymptomsOutputSchema>;

export async function diagnosePetSymptoms(input: DiagnosePetSymptomsInput): Promise<DiagnosePetSymptomsOutput> {
  return diagnosePetSymptomsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'diagnosePetSymptomsPrompt',
  input: {schema: DiagnosePetSymptomsInputSchema},
  output: {schema: DiagnosePetSymptomsOutputSchema},
  prompt: `You are a helpful AI veterinary assistant. Your role is to provide preliminary information based on reported pet symptoms. You ARE NOT a substitute for a real veterinarian.

Given the following pet information and symptoms, provide a structured response:
Pet Type: {{{petType}}}
Pet Age: {{{petAge}}} months
Symptoms: {{{symptoms}}}

Analyze the symptoms and provide:
1.  'possibleDiagnoses': A few (2-3) potential, concise diagnoses. Do not be definitive. Use phrases like "could be related to..." or "might indicate...".
2.  'healthSuggestions': General, safe, at-home suggestions if appropriate (e.g., "ensure access to fresh water", "provide a quiet resting place"). Do not suggest medications.
3.  'nextSteps': Actionable next steps for the owner (e.g., "monitor for vomiting or lethargy for the next 12 hours", "check gum color if breathing seems labored").
4.  'vetRecommendation': A clear recommendation on veterinary consultation. Be cautious. If there's any doubt or severity, recommend seeing a vet. Categorize urgency (e.g., immediate, within 24-48 hours, routine check-up if symptoms persist).
5.  'disclaimer': Include the standard disclaimer.

Prioritize the pet's safety in your vetRecommendation. If symptoms are severe, vague but concerning, or involve critical systems (breathing, consciousness, major bleeding, inability to urinate/defecate), always advise seeking veterinary attention promptly.
`,
  config: {
    safetySettings: [ // Loosen safety slightly for medical discussion, but still be cautious
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
    ],
  }
});

const diagnosePetSymptomsFlow = ai.defineFlow(
  {
    name: 'diagnosePetSymptomsFlow',
    inputSchema: DiagnosePetSymptomsInputSchema,
    outputSchema: DiagnosePetSymptomsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
        // Fallback or error handling if the prompt doesn't return structured output as expected.
        return {
            possibleDiagnoses: ["Could not determine possible diagnoses."],
            healthSuggestions: ["Ensure your pet is comfortable and has access to fresh water."],
            nextSteps: ["Monitor your pet closely."],
            vetRecommendation: "If you are concerned, please consult your veterinarian.",
            disclaimer: "This AI-generated information is not a substitute for professional veterinary advice. Always consult a qualified veterinarian for any health concerns or before making any decisions related to your pet's health."
        };
    }
    // Ensure disclaimer is always present
    return { ...output, disclaimer: output.disclaimer || "This AI-generated information is not a substitute for professional veterinary advice. Always consult a qualified veterinarian for any health concerns or before making any decisions related to your pet's health."};
  }
);
