'use client';

import { CheckoutForm } from "@/components/checkout-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/cart-context";
import Image from "next/image";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function CheckoutPage() {
    const { cart, getCartTotal, getCartRestaurant } = useCart();
    const router = useRouter();
    const restaurant = getCartRestaurant();
    const total = getCartTotal() + (restaurant?.deliveryFee ?? 0);

    useEffect(() => {
        if (cart.length === 0) {
            router.push('/');
        }
    }, [cart, router]);

    if (cart.length === 0) {
        return null; // or a loading spinner
    }

    return (
        <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8">
            ชำระเงิน
        </h1>
        <div className="grid lg:grid-cols-2 gap-12">
            <div>
                <CheckoutForm />
            </div>
            <div className="bg-muted/50 rounded-lg p-8">
                <h2 className="text-2xl font-semibold mb-6">สรุปรายการสั่งซื้อของคุณ</h2>
                <div className="space-y-4">
                    {cart.map(({item, quantity}) => {
                        const image = getPlaceholderImage(item.imageUrl);
                        return (
                            <div key={item.id} className="flex items-center gap-4">
                                {image && (
                                    <div className="relative h-16 w-16 rounded-md overflow-hidden">
                                        <Image src={image.imageUrl} alt={item.name} fill className="object-cover" data-ai-hint={image.imageHint} />
                                        <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold h-6 w-6 rounded-full flex items-center justify-center">{quantity}</span>
                                    </div>
                                )}
                                <div className="flex-grow">
                                    <p className="font-medium">{item.name}</p>
                                    <p className="text-sm text-muted-foreground">฿{item.price.toFixed(2)}</p>
                                </div>
                                <p className="font-semibold">฿{(item.price * quantity).toFixed(2)}</p>
                            </div>
                        )
                    })}
                </div>
                <Separator className="my-6" />
                <div className="space-y-2">
                    <div className="flex justify-between text-muted-foreground">
                        <p>ยอดรวม</p>
                        <p>฿{getCartTotal().toFixed(2)}</p>
                    </div>
                     <div className="flex justify-between text-muted-foreground">
                        <p>ค่าจัดส่ง</p>
                        <p>฿{restaurant?.deliveryFee.toFixed(2)}</p>
                    </div>
                </div>
                 <Separator className="my-6" />
                 <div className="flex justify-between font-bold text-xl">
                    <p>ทั้งหมด</p>
                    <p>฿{total.toFixed(2)}</p>
                 </div>
            </div>
        </div>
        </div>
    );
}
