'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';

interface Product { id: string; name: string; price: number; discount: number; image: string; inventory: number; }

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useStore();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!cart.length) {
      setProducts([]);
      return;
    }
    const ids = cart.map((item) => item.id).join(',');
    fetch(`/api/products?ids=${ids}`)
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []));
  }, [cart]);

  const lines = useMemo(() => {
    return cart.map((item) => {
      const product = products.find((product) => product.id === item.id);
      return { ...item, product };
    });
  }, [cart, products]);

  const total = lines.reduce((sum, item) => {
    const price = item.product ? item.product.price * (1 - item.product.discount / 100) : 0;
    return sum + price * item.quantity;
  }, 0);

  return (
    <main className="container py-10">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card">
            <h1 className="text-2xl font-semibold text-slate-900">Your cart</h1>
            {lines.length === 0 ? (
              <div className="mt-6 space-y-4 text-slate-600">
                <p>Your cart is empty. Browse products to add items.</p>
                <Link href="/products" className="text-brand-600 hover:underline">
                  Start shopping
                </Link>
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {lines.map((item) => (
                  <div key={item.id} className="grid gap-4 rounded-3xl border border-slate-200 p-4 sm:grid-cols-[120px_1fr_auto]">
                    <img src={item.product?.image} alt={item.product?.name} className="h-28 w-28 rounded-3xl object-cover" />
                    <div className="space-y-2">
                      <h2 className="text-lg font-semibold text-slate-900">{item.product?.name}</h2>
                      <p className="text-sm text-slate-500">₹{item.product ? (item.product.price * (1 - item.product.discount / 100)).toFixed(0) : '--'}</p>
                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <label htmlFor={`quantity-${item.id}`}>Qty:</label>
                        <input
                          id={`quantity-${item.id}`}
                          type="number"
                          min={1}
                          value={item.quantity}
                          aria-label="Update quantity"
                          className="w-20 rounded-md border border-slate-200 px-2 py-1"
                          onChange={(event) => updateQuantity(item.id, Number(event.target.value))}
                        />
                      </div>
                    </div>
                    <div className="flex flex-col items-start justify-between gap-3">
                      <Button type="button" className="px-3 py-2 text-sm" onClick={() => removeFromCart(item.id)}>
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="text-xl font-semibold text-slate-900">Order summary</h2>
            <div className="mt-4 space-y-4 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>₹{total.toFixed(0)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span>₹50</span>
              </div>
              <div className="flex items-center justify-between font-semibold text-slate-900">
                <span>Total</span>
                <span>₹{(total + 50).toFixed(0)}</span>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              <Link href="/checkout" className="block rounded-full bg-brand-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-brand-700">
                Checkout now
              </Link>
              <Button type="button" className="w-full bg-slate-100 text-slate-900 hover:bg-slate-200" onClick={clearCart}>
                Clear cart
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
