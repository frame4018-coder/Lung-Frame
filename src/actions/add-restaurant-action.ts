'use server';

import { addRestaurant } from "@/lib/data";
import type { Restaurant } from "@/lib/types";

export async function addRestaurantAction(restaurant: Omit<Restaurant, 'id' | 'menu' | 'reviews' | 'rating' | 'reviewsCount'>): Promise<string> {
    return await addRestaurant(restaurant);
}
