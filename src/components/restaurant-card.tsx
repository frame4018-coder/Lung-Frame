import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Star, Clock, CircleDollarSign } from 'lucide-react';
import type { Restaurant } from '@/lib/types';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Badge } from './ui/badge';

type RestaurantCardProps = {
  restaurant: Restaurant;
};

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const image = getPlaceholderImage(restaurant.imageUrl);
  return (
    <Link href={`/restaurants/${restaurant.id}`} className="group">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1">
        <CardHeader className="p-0">
          {image && (
             <div className="relative h-48 w-full">
                <Image
                src={image.imageUrl}
                alt={restaurant.name}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
                />
             </div>
          )}
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="text-lg font-bold truncate">{restaurant.name}</CardTitle>
          <CardDescription className="text-sm text-muted-foreground mt-1">{restaurant.cuisine}</CardDescription>
        </CardContent>
        <CardFooter className="p-4 pt-0 text-sm text-muted-foreground flex justify-between items-center">
            <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="font-semibold text-foreground">{restaurant.rating.toFixed(1)}</span>
                <span className="text-xs">({restaurant.reviewsCount})</span>
            </div>
            <Badge variant="secondary">{restaurant.deliveryTime} นาที</Badge>
        </CardFooter>
      </Card>
    </Link>
  );
}
