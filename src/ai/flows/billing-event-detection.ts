'use server';

/**
 * @fileOverview A billing event detection AI agent.
 *
 * - detectBillingEvent - A function that detects billing events based on camera activity.
 * - DetectBillingEventInput - The input type for the detectBillingEvent function.
 * - DetectBillingEventOutput - The return type for the detectBillingEvent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectBillingEventInputSchema = z.object({
  cameraActivity: z.string().describe('A description of the camera activity, including start and stop times, and any relevant events.'),
  customerDetails: z.string().describe('Details about the customer, including their billing plan and any relevant agreements.'),
});
export type DetectBillingEventInput = z.infer<typeof DetectBillingEventInputSchema>;

const DetectBillingEventOutputSchema = z.object({
  shouldBill: z.boolean().describe('Whether or not a billing event should be triggered based on the camera activity and customer details.'),
  billingDetails: z.string().optional().describe('Details about the billing event, including the amount to bill and the reason for the charge.'),
});
export type DetectBillingEventOutput = z.infer<typeof DetectBillingEventOutputSchema>;

export async function detectBillingEvent(input: DetectBillingEventInput): Promise<DetectBillingEventOutput> {
  return detectBillingEventFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectBillingEventPrompt',
  input: {schema: DetectBillingEventInputSchema},
  output: {schema: DetectBillingEventOutputSchema},
  prompt: `You are an expert billing event detection system. You will use the camera activity and customer details to determine whether or not a billing event should be triggered.

Camera Activity: {{{cameraActivity}}}
Customer Details: {{{customerDetails}}}

Based on this information, determine whether a billing event should be triggered. If so, provide the billing details, including the amount to bill and the reason for the charge. Set shouldBill to true if billing event should be triggered, otherwise set to false. Do not make assumptions - if there is not enough information, set shouldBill to false.
`,
});

const detectBillingEventFlow = ai.defineFlow(
  {
    name: 'detectBillingEventFlow',
    inputSchema: DetectBillingEventInputSchema,
    outputSchema: DetectBillingEventOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
