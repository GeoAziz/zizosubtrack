"use client";

import AppLayout from "@/components/app-layout";
import SubscriptionForm from "@/components/subscription-form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useParams } from "next/navigation";

export default function EditSubscriptionPage() {
    const { toast } = useToast();
    const params = useParams();
    const subId = params.subId;

    const existingSubscription = {
        serviceName: "Spotify Premium",
        amount: 299,
        billingDate: new Date("2024-08-05"),
        category: "Entertainment",
        notes: "Family plan",
    };

    const handleSubmit = (data: any) => {
        console.log("Updated Subscription Data:", data);
        toast({
            title: "Subscription Updated",
            description: `${data.serviceName} has been successfully updated.`,
        });
    };

    const handleDelete = () => {
        console.log("Deleting subscription:", subId);
        toast({
            title: "Subscription Deleted",
            description: `${existingSubscription.serviceName} has been removed.`,
            variant: "destructive",
        });
    }

    return (
        <AppLayout>
            <Card className="max-w-4xl mx-auto bg-card/80 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="text-3xl font-headline">Edit Subscription</CardTitle>
                    <CardDescription>Update the details for {existingSubscription.serviceName}.</CardDescription>
                </CardHeader>
                <CardContent>
                    <SubscriptionForm 
                        initialData={existingSubscription} 
                        onSubmit={handleSubmit}
                        onDelete={handleDelete}
                        isEditMode 
                    />
                </CardContent>
            </Card>
        </AppLayout>
    );
}
