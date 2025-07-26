'use server';

/**
 * @fileOverview A flow to generate a monthly summary of subscription spending and provide cost-saving insights.
 *
 * - generateMonthlySummary - A function that generates the monthly summary.
 * - GenerateMonthlySummaryInput - The input type for the generateMonthlySummary function.
 * - GenerateMonthlySummaryOutput - The return type for the generateMonthlySummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMonthlySummaryInputSchema = z.object({
  totalMonthlySpend: z.number().describe('The total amount spent on subscriptions this month in Ksh.'),
  subscriptionBreakdown: z.string().describe('A detailed breakdown of spending per subscription service.'),
});
export type GenerateMonthlySummaryInput = z.infer<typeof GenerateMonthlySummaryInputSchema>;

const GenerateMonthlySummaryOutputSchema = z.object({
  monthlyTotal: z.string().describe('A string stating the total amount spent this month in Ksh.'),
  insights: z.string().describe('Suggestions on where the user can cut costs on subscriptions.'),
});
export type GenerateMonthlySummaryOutput = z.infer<typeof GenerateMonthlySummaryOutputSchema>;

export async function generateMonthlySummary(input: GenerateMonthlySummaryInput): Promise<GenerateMonthlySummaryOutput> {
  return generateMonthlySummaryFlow(input);
}

const generateMonthlySummaryPrompt = ai.definePrompt({
  name: 'generateMonthlySummaryPrompt',
  input: {schema: GenerateMonthlySummaryInputSchema},
  output: {schema: GenerateMonthlySummaryOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the user's subscription spending and provide insights on how they can reduce costs.

  Total monthly spend: Ksh {{{totalMonthlySpend}}}
  Subscription breakdown: {{{subscriptionBreakdown}}}

  Provide a summary of the total spending and suggest specific subscriptions the user could consider canceling or downgrading to save money. Make the response concise and actionable.
  The monthlyTotal output should be in the format: "You’ve spent Ksh XXXX this month".
`,
});

const generateMonthlySummaryFlow = ai.defineFlow(
  {
    name: 'generateMonthlySummaryFlow',
    inputSchema: GenerateMonthlySummaryInputSchema,
    outputSchema: GenerateMonthlySummaryOutputSchema,
  },
  async input => {
    const {output} = await generateMonthlySummaryPrompt(input);
    return output!;
  }
);
