
'use server';

import { aiReviewSummaries, AiReviewSummariesInput } from '@/ai/flows/ai-review-summaries';

export async function getReviewSummary(input: AiReviewSummariesInput) {
    try {
        const result = await aiReviewSummaries(input);
        return result;
    } catch (error) {
        console.error("Error generating AI summary:", error);
        return { summary: "ขออภัย ไม่สามารถสร้างสรุปได้ในขณะนี้" };
    }
}
