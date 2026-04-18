'use client';

import { useEffect, useMemo, useState } from 'react';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface Address {
  id: string;
  label: string;
  line1: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  discount: number;
}

export default function CheckoutPage() {
  const { cart } = useStore();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedAddress, setSelectedAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [status, setStatus] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/user/addresses')
      .then((res) => res.json())
      .then((data) => setAddresses(data.addresses || []));
  }, []);

  useEffect(() => {
    if (!cart.length) return;
    const ids = cart.map((item) => item.id).join(',');
    fetch(`/api/products?ids=${ids}`)
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []));
  }, [cart]);

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = products.find((product) => product.id === item.id);
      if (!product) return sum;
      return sum + item.quantity * product.price * (1 - product.discount / 100);
    }, 0);
  }, [cart, products]);

  const total = subtotal + 50;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setStatus('');
    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ addressId: selectedAddress, paymentMethod })
    });
    setLoading(false);
    const data = await response.json();
    if (!response.ok) {
      setStatus(data.error || 'Unable to complete checkout.');
      return;
    }
    setStatus('Order created successfully! Redirecting...');
    if (data.checkoutUrl) window.location.href = data.checkoutUrl;
    else window.location.href = '/account';
  };

  return (
    <main className="container py-10">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card">
          <h1 className="text-2xl font-semibold text-slate-900">Checkout</h1>
          <form onSubmit={handleSubmit} className="mt-6 space-y-6">
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-900">Shipping address</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {addresses.map((address) => (
                  <label key={address.id} className="rounded-3xl border p-4 transition hover:border-brand-500">
                    <input
                      type="radio"
                      name="address"
                      value={address.id}
                      checked={selectedAddress === address.id}
                      onChange={() => setSelectedAddress(address.id)}
                      className="mr-2"
                    />
                    <div className="text-sm text-slate-700">
                      <p className="font-semibold text-slate-900">{address.label}</p>
                      <p>{address.line1}, {address.city}</p>
                      <p>{address.state} - {address.postalCode}</p>
                      <p>{address.country}</p>
                      <p className="text-slate-500">{address.phone}</p>
                    </div>
                  </label>
                ))}
              </div>
              {addresses.length === 0 && (
                <p className="text-sm text-slate-500">Add a shipping address from your account page before placing an order.</p>
              )}
            </div>
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-900">Payment method</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {['card', 'cod'].map((method) => (
                  <label key={method} className="rounded-3xl border p-4 transition hover:border-brand-500">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={() => setPaymentMethod(method as 'card' | 'cod')}
                      className="mr-2"
                    />
                    <span className="text-sm text-slate-700">{method === 'card' ? 'Credit / Debit card' : 'Cash on Delivery'}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="space-y-3 rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(0)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Shipping</span>
                <span>₹50</span>
              </div>
              <div className="flex items-center justify-between text-base font-semibold text-slate-900">
                <span>Total</span>
                <span>₹{total.toFixed(0)}</span>
              </div>
            </div>
            {status && <p className="text-sm text-brand-600">{status}</p>}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button type="submit" disabled={loading || !selectedAddress} className="flex-1 px-5 py-3">
                {loading ? 'Processing...' : 'Place order'}
              </Button>
              <a href="/account" className="inline-flex flex-1 items-center justify-center rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                Manage addresses
              </a>
            </div>
          </form>
        </div>
        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>
            <div className="mt-4 space-y-4">
              {cart.map((item) => {
                const product = products.find((product) => product.id === item.id);
                return (
                  <div key={item.id} className="flex items-center justify-between gap-3 text-sm text-slate-600">
                    <span>{product ? `Qty ${item.quantity} × ${product.name}` : item.id}</span>
                    <span>₹{product ? (item.quantity * product.price * (1 - product.discount / 100)).toFixed(0) : '...'}</span>
                  </div>
                );
              })}
              <div className="border-t border-slate-200 pt-4 text-sm text-slate-900">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(0)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Shipping</span>
                  <span>₹50</span>
                </div>
                <div className="mt-3 flex items-center justify-between font-semibold">
                  <span>Total</span>
                  <span>₹{total.toFixed(0)}</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
