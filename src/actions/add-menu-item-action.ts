'use server';

import { addMenuItem } from "@/lib/data";
import type { MenuItem } from "@/lib/types";

export async function addMenuItemAction(restaurantId: string, item: Omit<MenuItem, 'id'>): Promise<string> {
    return await addMenuItem(restaurantId, item);
}
