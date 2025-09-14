'use server';

import {
  assessIssuePriority,
  AssessIssuePriorityInput,
  AssessIssuePriorityOutput,
} from '@/ai/flows/automatic-issue-priority';
import { z } from 'zod';

const AssessIssuePriorityInputSchema = z.object({
  issueDescription: z.string(),
  location: z.string(),
  riskLevel: z.enum(['low', 'medium', 'high']),
  severity: z.string(),
});

export async function getPriorityAssessment(
  input: AssessIssuePriorityInput
): Promise<AssessIssuePriorityOutput> {
  const validatedInput = AssessIssuePriorityInputSchema.parse(input);
  const result = await assessIssuePriority(validatedInput);
  return result;
}
