import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/product-card';
import { SectionHeading } from '@/components/section-heading';

interface ProductsPageProps {
  searchParams: {
    category?: string;
    query?: string;
    sort?: string;
  };
}

const sortOptions = {
  'price-asc': { price: 'asc' as const },
  'price-desc': { price: 'desc' as const },
  newest: { createdAt: 'desc' as const }
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const filters: any = {};
  if (searchParams.category) filters.category = { slug: searchParams.category };
  if (searchParams.query) filters.OR = [
    { name: { contains: searchParams.query, mode: 'insensitive' } },
    { brand: { contains: searchParams.query, mode: 'insensitive' } },
    { description: { contains: searchParams.query, mode: 'insensitive' } }
  ];

  const products = await prisma.product.findMany({
    where: filters,
    orderBy: sortOptions[searchParams.sort as keyof typeof sortOptions] ?? { createdAt: 'desc' },
    include: { images: true },
    take: 24
  });

  return (
    <main className="container py-10">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading title="Shop all products" description="Filter, sort, and discover the right products for every lifestyle." />
        <div className="flex flex-wrap gap-3">
          <a href="/products?sort=price-asc" className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
            Price: low to high
          </a>
          <a href="/products?sort=price-desc" className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
            Price: high to low
          </a>
          <a href="/products?sort=newest" className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
            New arrivals
          </a>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            slug={product.slug}
            name={product.name}
            brand={product.brand}
            price={product.price}
            discount={product.discount}
            rating={product.rating}
            image={product.images[0]?.url ?? 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80'}
          />
        ))}
      </div>
    </main>
  );
}
