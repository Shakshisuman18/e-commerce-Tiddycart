'use client';

import Link from 'next/link';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { useStore } from '@/store/useStore';
import { Heart, ShoppingCart, Star } from 'lucide-react';

interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  brand: string;
  price: number;
  discount: number;
  rating: number;
  image: string;
}

export function ProductCard({ id, name, slug, brand, price, discount, rating, image }: ProductCardProps) {
  const { addToCart, addToWishlist } = useStore();

  return (
    <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card transition-all duration-300 hover:shadow-2xl hover:shadow-brand-500/10">
      <div className="relative overflow-hidden bg-slate-50">
        <Link href={`/products/${slug}`} className="block">
          <img
            src={image}
            alt={name}
            className="h-52 w-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {/* Quick action buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => addToWishlist(id)}
            className="rounded-full bg-white/90 p-2 shadow-lg backdrop-blur-sm hover:bg-white"
          >
            <Heart className="h-4 w-4 text-slate-600" />
          </button>
          <button
            onClick={() => addToCart(id)}
            className="rounded-full bg-brand-600 p-2 shadow-lg hover:bg-brand-700"
          >
            <ShoppingCart className="h-4 w-4 text-white" />
          </button>
        </div>

        {/* Discount badge */}
        {discount > 0 && (
          <Badge className="absolute top-3 left-3 bg-red-500 hover:bg-red-600">
            -{discount}%
          </Badge>
        )}
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs uppercase tracking-[0.2em] text-slate-500">{brand}</span>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium text-slate-600">{rating.toFixed(1)}</span>
          </div>
        </div>

        <Link href={`/products/${slug}`} className="block">
          <h3 className="text-base font-semibold text-slate-900 hover:text-brand-600 transition-colors line-clamp-2">
            {name}
          </h3>
        </Link>

        <div className="flex items-center gap-3">
          <span className="text-lg font-bold text-slate-900">
            ₹{(price * (1 - discount / 100)).toFixed(0)}
          </span>
          {discount > 0 && (
            <span className="text-sm text-slate-500 line-through">
              ₹{price.toFixed(0)}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            className="flex-1 px-3 py-2 text-sm bg-brand-600 hover:bg-brand-700"
            onClick={() => addToCart(id)}
          >
            Add to cart
          </Button>
        </div>
      </div>
    </div>
  );
}
