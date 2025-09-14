'use server';

/**
 * @fileOverview Automatically assesses the priority of reported issues based on factors like risk, location, and severity.
 *
 * - assessIssuePriority - A function that handles the issue priority assessment.
 * - AssessIssuePriorityInput - The input type for the assessIssuePriority function.
 * - AssessIssuePriorityOutput - The return type for the assessIssuePriority function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessIssuePriorityInputSchema = z.object({
  issueDescription: z.string().describe('The description of the reported issue.'),
  location: z.string().describe('The location of the reported issue (e.g., address or GPS coordinates).'),
  riskLevel: z.enum(['low', 'medium', 'high']).describe('The initial risk level assessment of the issue.'),
  severity: z.string().describe('A description of the severity of the reported issue.'),
});
export type AssessIssuePriorityInput = z.infer<typeof AssessIssuePriorityInputSchema>;

const AssessIssuePriorityOutputSchema = z.object({
  priorityLevel: z.enum(['low', 'medium', 'high', 'critical']).describe('The assessed priority level of the issue.'),
  reasoning: z.string().describe('The reasoning behind the assigned priority level.'),
});
export type AssessIssuePriorityOutput = z.infer<typeof AssessIssuePriorityOutputSchema>;

export async function assessIssuePriority(input: AssessIssuePriorityInput): Promise<AssessIssuePriorityOutput> {
  return assessIssuePriorityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessIssuePriorityPrompt',
  input: {schema: AssessIssuePriorityInputSchema},
  output: {schema: AssessIssuePriorityOutputSchema},
  prompt: `You are an AI assistant designed to assess the priority of civic issues based on the provided information.

  Given the following issue details, determine the appropriate priority level (low, medium, high, or critical) and provide a brief explanation for your decision.

  Issue Description: {{{issueDescription}}}
  Location: {{{location}}}
  Initial Risk Level: {{{riskLevel}}}
  Severity: {{{severity}}}

  Consider factors such as potential harm to the public, impact on infrastructure, and urgency of the situation.
  Return your assessment in JSON format.
  `,
});

const assessIssuePriorityFlow = ai.defineFlow(
  {
    name: 'assessIssuePriorityFlow',
    inputSchema: AssessIssuePriorityInputSchema,
    outputSchema: AssessIssuePriorityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
