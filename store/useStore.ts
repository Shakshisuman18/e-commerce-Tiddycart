'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface CartItemState {
  id: string;
  quantity: number;
}

interface StoreState {
  cart: CartItemState[];
  wishlist: string[];
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  clearCart: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      addToCart: (productId) =>
        set((state) => {
          const existing = state.cart.find((item) => item.id === productId);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
              )
            };
          }
          return { cart: [...state.cart, { id: productId, quantity: 1 }] };
        }),
      removeFromCart: (productId) =>
        set((state) => ({ cart: state.cart.filter((item) => item.id !== productId) })),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
          )
        })),
      addToWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist
            : [...state.wishlist, productId]
        })),
      removeFromWishlist: (productId) =>
        set((state) => ({ wishlist: state.wishlist.filter((id) => id !== productId) })),
      clearCart: () => set({ cart: [] })
    }),
    {
      name: 'next-commerce-store',
      storage: typeof window !== 'undefined' 
        ? createJSONStorage(() => window.localStorage)
        : createJSONStorage(() => ({
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          }))
    }
  )
);
