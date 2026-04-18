import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/product-card';
import { CategoryCard } from '@/components/category-card';
import { SectionHeading } from '@/components/section-heading';

export default async function HomePage() {
  const categories = await prisma.category.findMany({ take: 6 });
  const featuredProducts = await prisma.product.findMany({
    where: { featured: true },
    orderBy: { updatedAt: 'desc' },
    take: 8,
    include: { images: true }
  });

  // Category images mapping
  const categoryImages: Record<string, string> = {
    clothing: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    electronics: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80',
    beauty: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80',
    home: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80',
    groceries: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
    grooming: 'https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?auto=format&fit=crop&w=800&q=80'
  };

  return (
    <main className="container space-y-12 py-10">
      <section className="rounded-[2rem] bg-brand-600 p-10 text-white shadow-card">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr] lg:items-end">
          <div className="space-y-6">
            <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.3em] text-white/90">
              Explore the best deals
            </p>
            <h1 className="text-4xl font-semibold leading-tight">
              Build your cart with premium brands and fast delivery.
            </h1>
            <p className="max-w-xl text-slate-100/90 leading-7">
              A complete e-commerce storefront with product discovery, cart, checkout, seller and admin tools for your modern marketplace.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="/products" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-brand-700 shadow-lg shadow-brand-500/10 transition hover:bg-slate-100 hover:scale-105">
                Shop all products
              </a>
              <a href="/auth/signin" className="rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 hover:scale-105">
                Sign in
              </a>
            </div>
          </div>
          <div className="grid gap-4 rounded-[2rem] bg-white/10 p-6">
            <div className="rounded-3xl bg-white/10 p-6 text-sm text-slate-100">
              <p className="text-sm uppercase tracking-[0.3em] text-white/70">Today's deals</p>
              <div className="mt-4 space-y-3">
                <p>Up to 35% off on curated fashion and electronics.</p>
                <p>Free delivery across India for orders above ₹999.</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-white/10 p-4 text-sm text-slate-100">Women's Fashion</div>
              <div className="rounded-3xl bg-white/10 p-4 text-sm text-slate-100">Gadgets & accessories</div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading title="Browse by category" description="Shop by popular collections, top sellers, and trending categories." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              name={category.name}
              slug={category.slug}
              description={category.description ?? 'Quality handpicked items'}
              image={categoryImages[category.slug] || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'}
            />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading title="Trending products" description="Discover the hottest products chosen by customers and sellers." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              slug={product.slug}
              brand={product.brand}
              price={product.price}
              discount={product.discount}
              rating={product.rating}
              image={product.images[0]?.url ?? 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80'}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
