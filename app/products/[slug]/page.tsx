import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ProductReview } from '@/components/product-review';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ProductDetailActions } from '@/components/product-detail-actions';

interface ProductPageProps {
  params: { slug: string };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
    include: { images: true, reviews: { include: { user: true } }, category: true }
  });
  if (!product) return notFound();

  const related = await prisma.product.findMany({
    where: {
      categoryId: product.categoryId,
      id: { not: product.id }
    },
    take: 4,
    include: { images: true }
  });

  return (
    <main className="container py-10">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-4">
                <img
                  src={product.images[0]?.url ?? 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80'}
                  alt={product.name}
                  className="h-[430px] w-full rounded-3xl object-cover"
                />
                <div className="grid grid-cols-4 gap-3">
                  {product.images.slice(1, 5).map((image) => (
                    <img key={image.id} src={image.url} alt={product.name} className="h-24 w-full rounded-3xl object-cover" />
                  ))}
                </div>
              </div>
              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <Badge>{product.category.name}</Badge>
                    <span className="text-sm text-slate-500">{product.brand}</span>
                  </div>
                  <h1 className="text-3xl font-semibold text-slate-900">{product.name}</h1>
                  <p className="text-sm text-slate-600">{product.description}</p>
                </div>
                <div className="space-y-3 rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-semibold text-slate-900">₹{(product.price * (1 - product.discount / 100)).toFixed(0)}</span>
                    {product.discount > 0 && <span className="text-sm text-slate-500 line-through">₹{product.price.toFixed(0)}</span>}
                  </div>
                  <p className="text-sm text-slate-600">Discount {product.discount}% • {product.inventory} items available</p>
                </div>
                <ProductDetailActions productId={product.id} />
                <div className="rounded-3xl bg-white p-4 shadow-card">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900">Ratings & Reviews</p>
                    <p className="text-sm text-slate-500">{product.rating.toFixed(1)} / 5</p>
                  </div>
                  <div className="mt-4 space-y-4">
                    {product.reviews.map((review) => (
                      <ProductReview
                        key={review.id}
                        name={review.user.name ?? review.user.email ?? 'Anonymous'}
                        rating={review.rating}
                        comment={review.comment}
                        date={review.createdAt.toDateString()}
                      />
                    ))}
                    {product.reviews.length === 0 && <p className="text-sm text-slate-500">No reviews yet. Be the first to review this product.</p>}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-900">Similar products</h2>
                <Link href="/products" className="text-sm text-brand-600 hover:underline">
                  View all
                </Link>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((product) => (
                  <Link key={product.id} href={`/products/${product.slug}`} className="block rounded-3xl border border-slate-200 bg-slate-50 p-4 hover:border-brand-500">
                    <img src={product.images[0]?.url} alt={product.name} className="h-36 w-full rounded-3xl object-cover" />
                    <h3 className="mt-4 text-sm font-semibold text-slate-900">{product.name}</h3>
                    <p className="mt-2 text-sm text-slate-500">₹{(product.price * (1 - product.discount / 100)).toFixed(0)}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
