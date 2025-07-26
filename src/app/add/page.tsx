"use client";

import AppLayout from "@/components/app-layout";
import SubscriptionForm from "@/components/subscription-form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function AddSubscriptionPage() {
    const { toast } = useToast();

    const handleSubmit = (data: any) => {
        console.log("New Subscription Data:", data);
        toast({
            title: "Subscription Added",
            description: `${data.serviceName} has been successfully tracked.`,
        });
    };

    return (
        <AppLayout>
            <Card className="max-w-4xl mx-auto bg-card/80 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="text-3xl font-headline">Add New Subscription</CardTitle>
                    <CardDescription>Enter the details of your new subscription to start tracking.</CardDescription>
                </CardHeader>
                <CardContent>
                    <SubscriptionForm onSubmit={handleSubmit} />
                </CardContent>
            </Card>
        </AppLayout>
    );
}
