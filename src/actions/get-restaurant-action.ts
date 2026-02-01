'use server';

import { getRestaurant } from "@/lib/data";
import type { Restaurant } from "@/lib/types";

export async function getRestaurantAction(id: string): Promise<Restaurant | undefined> {
    const restaurant = await getRestaurant(id);
    return restaurant;
}
