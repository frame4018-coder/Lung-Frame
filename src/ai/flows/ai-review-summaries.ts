'use server';

/**
 * @fileOverview Provides AI-powered summaries of customer reviews for restaurants and dishes.
 *
 * - aiReviewSummaries - A function that generates a concise summary of customer reviews.
 * - AiReviewSummariesInput - The input type for the aiReviewSummaries function.
 * - AiReviewSummariesOutput - The return type for the aiReviewSummaries function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiReviewSummariesInputSchema = z.object({
  reviews: z.array(z.string()).describe('An array of customer review strings.'),
});
export type AiReviewSummariesInput = z.infer<typeof AiReviewSummariesInputSchema>;

const AiReviewSummariesOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the customer reviews.'),
});
export type AiReviewSummariesOutput = z.infer<typeof AiReviewSummariesOutputSchema>;

export async function aiReviewSummaries(input: AiReviewSummariesInput): Promise<AiReviewSummariesOutput> {
  return aiReviewSummariesFlow(input);
}

const filterOffensiveLanguageTool = ai.defineTool({
    name: 'filterOffensiveLanguage',
    description: 'This tool filters out any offensive or inappropriate language from a given text.',
    inputSchema: z.object({
        text: z.string().describe('The text to filter.')
    }),
    outputSchema: z.string(),
  },
  async (input) => {
    //Basic implementation - replace with a more sophisticated filtering mechanism if needed
    //This is a placeholder - replace with a real implementation.
    return input.text.replace(/(offensive|inappropriate)/gi, '[FILTERED]');
  }
);

const summarizeReviewsPrompt = ai.definePrompt({
  name: 'summarizeReviewsPrompt',
  input: {schema: AiReviewSummariesInputSchema},
  output: {schema: AiReviewSummariesOutputSchema},
  tools: [filterOffensiveLanguageTool],
  system: `คุณเป็นผู้ช่วย AI ที่ออกแบบมาเพื่อให้ข้อมูลสรุปที่กระชับเกี่ยวกับรีวิวของลูกค้าสำหรับร้านอาหารและอาหาร

  เป้าหมายของคุณคือการถ่ายทอดความรู้สึกโดยรวมที่แสดงในรีวิวอย่างรวดเร็ว โดยเน้นทั้งด้านบวกและด้านลบ
  หากมีรีวิวหลายรายการ ให้รวมเป็นข้อมูลสรุปที่สอดคล้องกัน
  ใช้เครื่องมือ filterOffensiveLanguage เพื่อลบภาษาที่ไม่เหมาะสมหรือไม่เหมาะสมออกจากรีวิวก่อนที่จะสรุป และตรวจสอบให้แน่ใจว่าบทสรุปสุดท้ายนั้นสะอาดและเป็นมืออาชีพ
  หากไม่มีการให้รีวิว ให้ระบุว่าไม่มีรีวิว`,
  prompt: `สรุปรีวิวของลูกค้าต่อไปนี้:

  {{#if reviews}}
  {{#each reviews}}
  - {{{this}}}
  {{/each}}
  {{else}}
  ไม่มีรีวิว
  {{/if}}`,
});

const aiReviewSummariesFlow = ai.defineFlow(
  {
    name: 'aiReviewSummariesFlow',
    inputSchema: AiReviewSummariesInputSchema,
    outputSchema: AiReviewSummariesOutputSchema,
  },
  async input => {
    if (!input.reviews || input.reviews.length === 0) {
      return {summary: 'ไม่มีรีวิว'};
    }

    const {output} = await summarizeReviewsPrompt(input);
    return output!;
  }
);
