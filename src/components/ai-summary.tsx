'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getReviewSummary } from '@/actions/summarize-reviews';
import { Bot, Sparkles, ThumbsDown, ThumbsUp } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

type AiSummaryProps = {
  reviews: string[];
};

export function AiSummary({ reviews }: AiSummaryProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setError(null);
    setSummary(null);
    const result = await getReviewSummary({ reviews });
    if (result.summary && !result.summary.toLowerCase().includes("no reviews")) {
      setSummary(result.summary);
    } else {
      setSummary("รีวิวไม่เพียงพอที่จะสร้างบทสรุป");
    }
    setIsLoading(false);
  };

  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardHeader className="flex flex-row items-start gap-4">
        <div className="bg-primary text-primary-foreground p-3 rounded-lg">
            <Bot className="h-6 w-6" />
        </div>
        <div>
            <CardTitle className="text-primary font-headline">สรุปด้วย AI</CardTitle>
            <CardDescription>ภาพรวมโดยย่อของสิ่งที่ผู้คนพูดถึง</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading && (
            <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </div>
        )}
        {summary && !isLoading && (
          <div className="space-y-4">
            <p className="text-sm text-foreground leading-relaxed">{summary}</p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t">
                <p>สรุปนี้มีประโยชน์หรือไม่</p>
                <Button variant="ghost" size="icon" className="h-7 w-7"><ThumbsUp className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-7 w-7"><ThumbsDown className="h-4 w-4" /></Button>
            </div>
          </div>
        )}
        {error && <p className="text-destructive text-sm">{error}</p>}
        {!summary && !error && !isLoading && (
            <Button onClick={handleGenerateSummary} disabled={isLoading || reviews.length === 0}>
                <Sparkles className="mr-2 h-4 w-4" />
                {reviews.length > 0 ? 'สร้างสรุป' : 'ไม่มีรีวิวให้สรุป'}
            </Button>
        )}
      </CardContent>
    </Card>
  );
}
