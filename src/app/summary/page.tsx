"use client";

import { useState } from "react";
import AppLayout from "@/components/app-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getMonthlySummary } from "./actions";
import { BarChart, Lightbulb, Zap } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { GenerateMonthlySummaryOutput } from "@/ai/flows/generate-monthly-summary";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function SummaryPage() {
    const [summary, setSummary] = useState<GenerateMonthlySummaryOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        setIsLoading(true);
        setError(null);
        setSummary(null);
        try {
            const result = await getMonthlySummary();
            setSummary(result);
        } catch (e) {
            setError("Failed to generate summary. Please try again later.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AppLayout>
            <div className="max-w-4xl mx-auto space-y-8">
                <header>
                    <h1 className="text-4xl font-bold font-headline">Monthly Summary</h1>
                    <p className="text-muted-foreground">Generate AI-powered insights on your spending.</p>
                </header>

                <Card className="text-center bg-card/80 backdrop-blur-sm">
                    <CardContent className="p-8">
                        <Button onClick={handleGenerate} disabled={isLoading} size="lg" className="btn-accent-glow">
                            <Zap className="mr-2 h-5 w-5"/>
                            {isLoading ? 'Generating Mission Report...' : 'Generate AI Summary'}
                        </Button>
                    </CardContent>
                </Card>

                {error && (
                    <Alert variant="destructive">
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                <div className="grid md:grid-cols-2 gap-8">
                    <Card className="bg-card/80 backdrop-blur-sm">
                        <CardHeader className="flex flex-row items-center gap-4">
                             <BarChart className="w-8 h-8 text-primary"/>
                            <div>
                                <CardTitle>Spending Report</CardTitle>
                                <CardDescription>Your total expenditure for this cycle.</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {isLoading && <Skeleton className="h-8 w-3/4" />}
                            {summary && <p className="text-2xl font-bold">{summary.monthlyTotal}</p>}
                            {!summary && !isLoading && <p className="text-muted-foreground">Click generate to see your report.</p>}
                        </CardContent>
                    </Card>
                    <Card className="bg-card/80 backdrop-blur-sm">
                        <CardHeader className="flex flex-row items-center gap-4">
                            <Lightbulb className="w-8 h-8 text-primary"/>
                            <div>
                                <CardTitle>AI Insights</CardTitle>
                                <CardDescription>Cost-saving suggestions from Zizo.</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {isLoading && <div className="space-y-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /></div>}
                            {summary && <p className="text-sm leading-relaxed">{summary.insights}</p>}
                            {!summary && !isLoading && <p className="text-muted-foreground">Click generate to see your insights.</p>}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
