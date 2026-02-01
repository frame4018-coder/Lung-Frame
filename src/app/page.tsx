import Link from 'next/link';
import { RestaurantCard } from '@/components/restaurant-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getRestaurants } from '@/lib/data';
import { ChefHat, Search, Utensils } from 'lucide-react';

export default async function Home() {
  const restaurants = await getRestaurants();

  const categories = [
    { name: 'อาหารไทย', icon: <Utensils className="h-5 w-5" /> },
    { name: 'อาหารอิตาเลียน', icon: <Utensils className="h-5 w-5" /> },
    { name: 'อาหารญี่ปุ่น', icon: <Utensils className="h-5 w-5" /> },
    { name: 'อาหารเพื่อสุขภาพ', icon: <Utensils className="h-5 w-5" /> },
    { name: 'ของหวาน', icon: <ChefHat className="h-5 w-5" /> },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center py-12 md:py-20">
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-4">
          อาหารอร่อย ส่งตรงถึงคุณ
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          สั่งอาหารจากร้านโปรดของคุณกับ Lung-Frame
        </p>
        <div className="max-w-xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="ค้นหาร้านอาหารหรือประเภทอาหาร..."
              className="w-full pl-12 h-14 text-base rounded-full shadow-md focus-visible:ring-accent"
            />
          </div>
          <div className="flex flex-wrap gap-2 justify-center mt-4">
            {categories.map((cat) => (
              <Button key={cat.name} variant="ghost" className="gap-2">
                {cat.icon} {cat.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold font-headline">
            ร้านอาหารยอดนิยม
          </h2>
          <Button variant="link" asChild>
            <Link href="/restaurants">ดูทั้งหมด</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>
    </div>
  );
}
