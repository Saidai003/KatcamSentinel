'use client';

import { useEffect, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bot, CheckCircle, Loader2, Send, XCircle } from 'lucide-react';

import { checkBillingEvent, type BillingFormState } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Customer } from '@/lib/types';
import { getCustomerDetailsAsString } from '@/lib/data';

const formSchema = z.object({
  cameraActivity: z.string().min(10, { message: 'Please provide a more detailed description of the camera activity.' }),
  customerDetails: z.string().min(1, { message: 'Please select a customer.' }),
});

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" />
          Analyze Event
        </>
      )}
    </Button>
  );
}

export function BillingEventForm({ customers }: { customers: Customer[] }) {
  const initialState: BillingFormState = { message: '', errors: {} };
  const [state, dispatch] = useFormState(checkBillingEvent, initialState);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cameraActivity: '',
      customerDetails: '',
    },
  });

  useEffect(() => {
    if (state.errors) {
      if (state.errors.cameraActivity) {
        form.setError('cameraActivity', { type: 'manual', message: state.errors.cameraActivity[0] });
      }
      if (state.errors.customerDetails) {
        form.setError('customerDetails', { type: 'manual', message: state.errors.customerDetails[0] });
      }
    }
  }, [state, form]);

  const handleCustomerChange = (customerId: string) => {
      const customer = customers.find(c => c.id === customerId);
      if(customer) {
        setSelectedCustomer(customer);
        form.setValue('customerDetails', getCustomerDetailsAsString(customer), { shouldValidate: true });
      }
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form action={dispatch} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Billing Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="cameraActivity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Camera Activity Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe the camera activity, including times, events, and any relevant details..."
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormItem>
                <FormLabel>Customer</FormLabel>
                 <Select onValueChange={handleCustomerChange}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a customer to load details" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                    {customers.map(customer => (
                        <SelectItem key={customer.id} value={customer.id}>
                        {customer.name}
                        </SelectItem>
                    ))}
                    </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>

              <FormField
                control={form.control}
                name="customerDetails"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Customer Details for AI Analysis</FormLabel>
                    <FormControl>
                      <Textarea
                        className="min-h-[100px] bg-muted/50"
                        readOnly
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </Card>
        </form>
      </Form>

      {state.result && (
        <Card>
          <CardHeader className="flex flex-row items-center gap-4 space-y-0">
            <div className="p-2 bg-primary/10 rounded-lg">
                <Bot className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>AI Analysis Result</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {state.result.shouldBill ? (
              <div className="flex items-start gap-3 p-4 bg-green-500/10 rounded-md border border-green-500/20">
                <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-green-700 dark:text-green-400">Billing Event Recommended</p>
                  <p className="text-sm text-muted-foreground">{state.result.billingDetails}</p>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3 p-4 bg-red-500/10 rounded-md border border-red-500/20">
                <XCircle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-red-700 dark:text-red-400">No Billing Event Recommended</p>
                   <p className="text-sm text-muted-foreground">{state.result.billingDetails || 'The AI determined that based on the provided information, a billing event is not warranted.'}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
