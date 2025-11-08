'use server';

import { z } from 'zod';
import { detectBillingEvent, type DetectBillingEventInput, type DetectBillingEventOutput } from '@/ai/flows/billing-event-detection';
import { revalidatePath } from 'next/cache';

const BillingSchema = z.object({
  cameraActivity: z.string().min(10, { message: 'Camera activity description is too short.' }),
  customerDetails: z.string().min(10, { message: 'Customer details are too short.' }),
});

export type BillingFormState = {
  message: string;
  result?: DetectBillingEventOutput;
  errors?: {
    cameraActivity?: string[];
    customerDetails?: string[];
  };
};

export async function checkBillingEvent(
  prevState: BillingFormState,
  formData: FormData
): Promise<BillingFormState> {
  const validatedFields = BillingSchema.safeParse({
    cameraActivity: formData.get('cameraActivity'),
    customerDetails: formData.get('customerDetails'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Validation failed. Please check the fields.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  try {
    const input: DetectBillingEventInput = {
      cameraActivity: validatedFields.data.cameraActivity,
      customerDetails: validatedFields.data.customerDetails,
    };
    
    const result = await detectBillingEvent(input);

    revalidatePath('/billing');
    
    return {
      message: 'Analysis complete.',
      result,
    };
    
  } catch (error) {
    console.error(error);
    return {
      message: 'An error occurred during analysis. Please try again.',
    };
  }
}
