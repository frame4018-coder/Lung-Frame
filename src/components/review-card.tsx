import { Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Card, CardContent } from './ui/card';
import type { Review } from '@/lib/types';
import { getPlaceholderImage } from '@/lib/placeholder-images';

type ReviewCardProps = {
  review: Review;
};

export function ReviewCard({ review }: ReviewCardProps) {
  const avatarImage = getPlaceholderImage(`user-avatar-${(review.id % 3) + 1}`);
  
  return (
    <div className="flex gap-4">
      <Avatar>
        {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={review.author} data-ai-hint={avatarImage.imageHint}/>}
        <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <div className="flex items-center justify-between">
            <p className="font-semibold">{review.author}</p>
            <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                    <Star
                    key={i}
                    className={`h-4 w-4 ${i < review.rating ? 'text-amber-500 fill-amber-500' : 'text-muted-foreground/30'}`}
                    />
                ))}
            </div>
        </div>
        <p className="text-sm text-muted-foreground mt-2">{review.comment}</p>
      </div>
    </div>
  );
}
