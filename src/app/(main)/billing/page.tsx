import { PageHeader } from "@/components/page-header";
import { getCustomers } from "@/lib/data";
import { BillingEventForm } from "./components/billing-event-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function BillingPage() {
  const customers = await getCustomers();

  return (
    <div className="grid gap-8">
      <PageHeader
        title="Billing Event Detection"
        description="Use our AI tool to analyze camera activity and customer details to identify potential billing events. This helps automate and streamline your billing process."
      />
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
            <BillingEventForm customers={customers} />
        </div>
        <div className="space-y-4">
            <Card>
                <CardHeader>
                    <CardTitle>How it Works</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                    <p>1. Provide a description of camera activity (e.g., recording times, detected motion).</p>
                    <p>2. Select a customer to load their billing plan and agreements.</p>
                    <p>3. The AI will analyze the information and suggest if a billing event should occur based on the provided context.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Example Usage</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                   <p className="font-mono text-xs">
                    <strong>Camera Activity:</strong> "Camera CAM-001 recorded from 09:00 to 17:00. Motion was detected between 14:00 and 14:15."<br/><br/>
                    <strong>Customer:</strong> Secure Logistics
                   </p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
