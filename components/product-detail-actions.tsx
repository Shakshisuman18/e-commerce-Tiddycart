'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { useStore } from '@/store/useStore';

export function ProductDetailActions({ productId }: { productId: string }) {
  const [status, setStatus] = useState<string>('');
  const { addToCart } = useStore();

  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="flex flex-wrap gap-3">
        <Button className="flex-1 px-5 py-3" onClick={() => { addToCart(productId); setStatus('Added to cart'); }}>
          Add to cart
        </Button>
        <Button className="flex-1 bg-slate-100 text-slate-900 hover:bg-slate-200" onClick={() => { addToCart(productId); setStatus('Added to cart'); }}>
          Buy now
        </Button>
      </div>
      {status && <p className="text-sm text-brand-600">{status}</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">Fast delivery within 2 business days.</div>
        <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">Free returns and secure payment options.</div>
      </div>
    </div>
  );
}
