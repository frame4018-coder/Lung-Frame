'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { CartItem, MenuItem, Restaurant } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { getRestaurantAction } from '@/actions/get-restaurant-action';

type CartContextType = {
  cart: CartItem[];
  addToCart: (item: MenuItem, quantity: number, restaurantId: string) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartRestaurant: () => Restaurant | null;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Load cart from localStorage on initial render
    try {
        const localCart = localStorage.getItem('cart');
        if (localCart) {
            setCart(JSON.parse(localCart));
        }
    } catch (error) {
        console.error("Failed to parse cart from localStorage", error);
        localStorage.removeItem('cart');
    }
  }, []);

  useEffect(() => {
    // Save cart to localStorage whenever it changes
    localStorage.setItem('cart', JSON.stringify(cart));

    async function fetchRestaurantForCart() {
      const restaurantId = cart.length > 0 ? cart[0].restaurantId : null;

      if (!restaurantId) {
        if(restaurant) {
          setRestaurant(null);
        }
        return;
      }

      if (!restaurant || restaurant.id !== restaurantId) {
        const fetchedRestaurant = await getRestaurantAction(restaurantId);
        setRestaurant(fetchedRestaurant ?? null);
      }
    }
    fetchRestaurantForCart();

  }, [cart, restaurant]);

  const getCartRestaurant = (): Restaurant | null => {
    return restaurant;
  };

  const addToCart = (item: MenuItem, quantity: number, restaurantId: string) => {
    const currentRestaurant = getCartRestaurant();
    if (currentRestaurant && currentRestaurant.id !== restaurantId) {
      toast({
        variant: 'destructive',
        title: 'ร้านอาหารอื่น',
        description: `คุณสามารถสั่งอาหารได้จากร้านเดียวในแต่ละครั้ง ล้างตะกร้าของคุณเพื่อเพิ่มรายการจากร้านอาหารนี้`,
      });
      return;
    }

    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.item.id === item.id);
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.item.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
        );
      } else {
        return [...prevCart, { item, quantity, restaurantId }];
      }
    });

    toast({
        title: "เพิ่มลงในตะกร้าแล้ว",
        description: `${quantity} x ${item.name} ถูกเพิ่มเข้าไปในรถเข็นของคุณแล้ว`,
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((cartItem) => cartItem.item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCart((prevCart) =>
        prevCart.map((cartItem) =>
          cartItem.item.id === itemId ? { ...cartItem, quantity } : cartItem
        )
      );
    }
  };

  const clearCart = () => {
    setCart([]);
  };
  
  const getCartTotal = (): number => {
    return cart.reduce((total, cartItem) => total + cartItem.item.price * cartItem.quantity, 0);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal, getCartRestaurant }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
