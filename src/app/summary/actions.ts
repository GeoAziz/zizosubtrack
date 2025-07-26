'use server';

import { generateMonthlySummary } from "@/ai/flows/generate-monthly-summary";
import type { GenerateMonthlySummaryOutput } from "@/ai/flows/generate-monthly-summary";

// Mocking subscription data for now
const mockSubscriptions = [
    { service: 'Netflix', amount: 1549 },
    { service: 'Spotify', amount: 299 },
    { service: 'Notion', amount: 1000 },
    { service: 'Vercel', amount: 2000 },
];

export async function getMonthlySummary(): Promise<GenerateMonthlySummaryOutput> {
    const totalMonthlySpend = mockSubscriptions.reduce((sum, sub) => sum + sub.amount, 0);
    const subscriptionBreakdown = mockSubscriptions.map(sub => `${sub.service}: Ksh ${sub.amount}`).join('\n');

    try {
        const result = await generateMonthlySummary({
            totalMonthlySpend,
            subscriptionBreakdown,
        });
        return result;
    } catch (error) {
        console.error("AI flow error:", error);
        throw new Error("Failed to generate AI summary.");
    }
}
