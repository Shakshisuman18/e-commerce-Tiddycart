'use client';

import Link from 'next/link';
import { Badge } from './ui/badge';

interface CategoryCardProps {
  name: string;
  slug: string;
  description?: string;
  image: string;
}

export function CategoryCard({ name, slug, description, image }: CategoryCardProps) {
  return (
    <Link href={`/products?category=${slug}`} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative h-48 overflow-hidden bg-slate-50">
        <img src={image} alt={name} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-slate-900">{name}</h3>
          <Badge>Shop</Badge>
        </div>
        <p className="text-sm leading-6 text-slate-600">{description ?? 'Top products from this category'}</p>
      </div>
    </Link>
  );
}
