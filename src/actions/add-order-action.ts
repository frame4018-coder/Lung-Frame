'use server';

import { addOrder } from '@/lib/data';
import type { CartItem, OrderStatus } from '@/lib/types';

type NewOrderPayload = {
    customerName: string;
    customerPhone: string;
    customerAddress: string;
    restaurantId: string;
    restaurantName: string;
    items: CartItem[];
    total: number;
    status: OrderStatus;
    paymentMethod: 'wallet' | 'cod';
}

export async function addOrderAction(order: NewOrderPayload): Promise<string> {
    return await addOrder(order);
}
