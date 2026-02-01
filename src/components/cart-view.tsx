'use client';

import { useCart } from '@/context/cart-context';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export function CartView() {
  const { cart, removeFromCart, updateQuantity, clearCart, getCartTotal, getCartRestaurant } = useCart();
  const router = useRouter();
  const restaurant = getCartRestaurant();

  const handleCheckout = () => {
    router.push('/checkout');
  };
  
  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <ShoppingCart className="mx-auto h-24 w-24 text-muted-foreground/50" />
        <h2 className="mt-6 text-2xl font-semibold">ตะกร้าของคุณว่างเปล่า</h2>
        <p className="mt-2 text-muted-foreground">
          ดูเหมือนว่าคุณยังไม่ได้เพิ่มอะไรลงในตะกร้าของคุณ
        </p>
        <Button asChild className="mt-6">
          <Link href="/">เริ่มสั่งอาหาร</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <Card>
          <CardHeader className="flex flex-row justify-between items-start">
            <div>
              <CardTitle>รายการสั่งซื้อของคุณ</CardTitle>
              {restaurant && <CardDescription>จาก <Link href={`/restaurants/${restaurant.id}`} className="text-primary font-medium hover:underline">{restaurant.name}</Link></CardDescription>}
            </div>
            <Button variant="outline" size="sm" onClick={clearCart}>
              <Trash2 className="mr-2 h-4 w-4" />
              ล้างตะกร้า
            </Button>
          </CardHeader>
          <CardContent>
            <ul className="divide-y">
              {cart.map(({ item, quantity }) => {
                const image = getPlaceholderImage(item.imageUrl);
                return (
                  <li key={item.id} className="flex items-center py-4">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="rounded-md object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    )}
                    <div className="ml-4 flex-grow">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        ฿{item.price.toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.id, quantity - 1)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center font-medium">{quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.id, quantity + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="ml-4 text-muted-foreground hover:text-destructive"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>สรุปรายการสั่งซื้อ</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span>ยอดรวม</span>
              <span>฿{getCartTotal().toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>ค่าจัดส่ง</span>
              <span>฿{restaurant?.deliveryFee.toFixed(2) ?? '0.00'}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <span>ทั้งหมด</span>
              <span>฿{(getCartTotal() + (restaurant?.deliveryFee ?? 0)).toFixed(2)}</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" size="lg" onClick={handleCheckout}>
              ดำเนินการชำระเงิน
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
