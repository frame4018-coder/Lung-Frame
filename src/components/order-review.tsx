'use client';

import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from 'react';

export function OrderReview({ orderId }: { orderId: string }) {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleReview = () => {
    setIsSubmitting(true);
    toast({
      title: 'THANK YOU',
      description: 'ขอบคุณสำหรับรีวิว! กำลังนำคุณกลับสู่หน้าหลัก',
    });

    setTimeout(() => {
      router.push('/');
    }, 2000);
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle>ให้คะแนนประสบการณ์ของคุณ</CardTitle>
        <CardDescription>คำสั่งซื้อ #{orderId}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center space-y-4">
        <p className="text-muted-foreground">การรีวิวของคุณช่วยให้เราปรับปรุงบริการได้</p>
        <Button onClick={handleReview} size="lg" disabled={isSubmitting}>
          {isSubmitting ? 'กำลังส่ง...' : 'รีวิว'}
        </Button>
      </CardContent>
    </Card>
  );
}
