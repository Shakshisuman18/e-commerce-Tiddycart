'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/section-heading';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';

interface Product { id: string; name: string; slug: string; brand: string; price: number; discount: number; rating: number; image: string; }

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart } = useStore();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!wishlist.length) {
      setProducts([]);
      return;
    }
    const ids = wishlist.join(',');
    fetch(`/api/products?ids=${ids}`)
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []));
  }, [wishlist]);

  return (
    <div className="container py-10">
      <div className="mb-8">
        <SectionHeading
          title="My Wishlist"
          description={`${products.length} ${products.length === 1 ? 'item' : 'items'} saved for later`}
        />
      </div>

      {products.length === 0 ? (
        <div className="text-center py-16">
          <div className="mx-auto w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-4">
            <Heart className="w-12 h-12 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Your wishlist is empty</h3>
          <p className="text-slate-600 mb-6">Start adding products you love to your wishlist!</p>
          <Link
            href="/products"
            className="inline-flex items-center px-6 py-3 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors font-medium"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card hover:shadow-lg transition-shadow"
            >
              <div className="grid gap-4 sm:grid-cols-[120px_1fr_auto]">
                <Link href={`/products/${product.slug}`} className="block">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-28 w-28 rounded-xl object-cover hover:scale-105 transition-transform"
                  />
                </Link>

                <div className="space-y-2">
                  <Link href={`/products/${product.slug}`}>
                    <h3 className="text-lg font-semibold text-slate-900 hover:text-brand-600 transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-slate-500 uppercase tracking-wide">{product.brand}</p>
                  <div className="flex items-center gap-3">
                    <span className="text-xl font-bold text-slate-900">
                      ₹{(product.price * (1 - product.discount / 100)).toFixed(0)}
                    </span>
                    {product.discount > 0 && (
                      <span className="text-sm text-slate-500 line-through">
                        ₹{product.price.toFixed(0)}
                      </span>
                    )}
                    {product.discount > 0 && (
                      <span className="text-sm font-medium text-red-600">
                        -{product.discount}%
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-300'}`} viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm text-slate-600 ml-1">({product.rating})</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => addToCart(product.id)}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors font-medium"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium"
                  >
                    <Trash2 className="w-4 h-4" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
