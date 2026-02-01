import Image from "next/image";
import { getRestaurant } from "@/lib/data";
import { notFound } from "next/navigation";
import { Star, Clock, CircleDollarSign } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MenuItemCard } from "@/components/menu-item-card";
import { ReviewCard } from "@/components/review-card";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { AiSummary } from "@/components/ai-summary";

type RestaurantPageProps = {
  params: {
    id: string;
  };
};

export default async function RestaurantPage({ params }: RestaurantPageProps) {
  const restaurant = await getRestaurant(params.id);

  if (!restaurant) {
    notFound();
  }

  const image = getPlaceholderImage(restaurant.imageUrl);
  const reviewComments = restaurant.reviews.map(r => r.comment);

  return (
    <div>
      <section className="relative h-64 md:h-80 w-full">
        {image && (
          <Image
            src={image.imageUrl}
            alt={restaurant.name}
            fill
            className="object-cover"
            data-ai-hint={image.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 container mx-auto px-4 flex flex-col justify-end pb-8">
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-white">
                {restaurant.name}
            </h1>
            <p className="text-lg text-white/90 mt-2">{restaurant.cuisine}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground mb-8">
            <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="font-semibold text-foreground">{restaurant.rating.toFixed(1)}</span>
                ({restaurant.reviewsCount} รีวิว)
            </div>
             <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {restaurant.deliveryTime} นาทีในการจัดส่ง
            </div>
             <div className="flex items-center gap-1.5">
                <CircleDollarSign className="w-4 h-4" />
                ฿{restaurant.deliveryFee.toFixed(2)} ค่าจัดส่ง
            </div>
        </div>

        <Tabs defaultValue="menu" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:w-96">
            <TabsTrigger value="menu">เมนู</TabsTrigger>
            <TabsTrigger value="reviews">รีวิว</TabsTrigger>
          </TabsList>
          <TabsContent value="menu" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restaurant.menu.map(item => (
                <MenuItemCard key={item.id} item={item} restaurantId={restaurant.id} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {restaurant.reviews.map(review => (
                        <ReviewCard key={review.id} review={review} />
                    ))}
                </div>
                 <div className="lg:col-span-1">
                    <AiSummary reviews={reviewComments} />
                </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
