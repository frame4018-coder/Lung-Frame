'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Landmark, Wallet } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { useRouter } from 'next/navigation';
import { addOrderAction } from '@/actions/add-order-action';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

const formSchema = z.object({
  paymentMethod: z.enum(['wallet', 'cod'], {
    required_error: 'คุณต้องเลือกวิธีการชำระเงิน',
  }),
});

export function CheckoutForm() {
  const { cart, clearCart, getCartTotal, getCartRestaurant } = useCart();
  const router = useRouter();
  const { toast } = useToast();
  const restaurant = getCartRestaurant();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      paymentMethod: 'cod',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!restaurant) {
        toast({
            variant: "destructive",
            title: "เกิดข้อผิดพลาด",
            description: "ไม่พบร้านอาหารสำหรับตะกร้าสินค้านี้",
        });
        return;
    }

    setIsSubmitting(true);

    try {
        const total = getCartTotal() + (restaurant?.deliveryFee ?? 0);
        await addOrderAction({
            customerName: "ลูกค้า Lung-Frame",
            customerPhone: "N/A",
            customerAddress: "N/A",
            restaurantId: restaurant.id,
            restaurantName: restaurant.name,
            items: cart,
            total: total,
            status: 'กำลังดำเนินการ',
            paymentMethod: values.paymentMethod,
        });
        
        clearCart();
        toast({
            title: "THANK YOU",
            description: "ขอบคุณสำหรับการสั่งซื้อ! กำลังนำคุณกลับสู่หน้าหลัก",
        });
        
        setTimeout(() => {
            router.push('/');
        }, 2000);

    } catch (error) {
        console.error("Error placing order:", error);
        toast({
            variant: "destructive",
            title: "เกิดข้อผิดพลาด",
            description: "ไม่สามารถสั่งอาหารได้ โปรดลองอีกครั้ง",
        });
        setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>วิธีการชำระเงิน</CardTitle>
            <CardDescription>เลือกวิธีการชำระเงินที่คุณต้องการ</CardDescription>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="paymentMethod"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-col space-y-1"
                    >
                      <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 has-[[data-state=checked]]:border-primary">
                        <FormControl>
                          <RadioGroupItem value="wallet" />
                        </FormControl>
                        <Wallet className="h-5 w-5 text-muted-foreground" />
                        <FormLabel className="font-normal flex-grow">
                          กระเป๋าเงินมือถือ
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 has-[[data-state=checked]]:border-primary">
                        <FormControl>
                          <RadioGroupItem value="cod" />
                        </FormControl>
                        <Landmark className="h-5 w-5 text-muted-foreground" />
                        <FormLabel className="font-normal flex-grow">
                          เก็บเงินปลายทาง
                        </FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
          {isSubmitting ? 'กำลังดำเนินการ...' : 'สั่งอาหาร'}
        </Button>
      </form>
    </Form>
  );
}
