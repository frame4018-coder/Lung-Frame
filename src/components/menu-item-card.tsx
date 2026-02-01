'use client';

import Image from 'next/image';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { useCart } from '@/context/cart-context';
import type { MenuItem, Restaurant } from '@/lib/types';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Plus } from 'lucide-react';

type MenuItemCardProps = {
  item: MenuItem;
  restaurantId: string;
};

export function MenuItemCard({ item, restaurantId }: MenuItemCardProps) {
  const { addToCart } = useCart();
  const image = getPlaceholderImage(item.imageUrl);

  return (
    <Card className="flex flex-col">
      {image && (
        <div className="relative h-48 w-full">
            <Image
            src={image.imageUrl}
            alt={item.name}
            fill
            className="rounded-t-lg object-cover"
            data-ai-hint={image.imageHint}
            />
        </div>
      )}
      <CardHeader>
        <CardTitle>{item.name}</CardTitle>
        <CardDescription className="h-10 text-ellipsis overflow-hidden">
          {item.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow"></CardContent>
      <CardFooter className="flex justify-between items-center">
        <p className="text-lg font-semibold">฿{item.price.toFixed(2)}</p>
        <Button onClick={() => addToCart(item, 1, restaurantId)}>
          <Plus className="mr-2 h-4 w-4" /> เพิ่ม
        </Button>
      </CardFooter>
    </Card>
  );
}
