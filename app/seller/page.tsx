import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export default async function SellerPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email || session.user.role !== 'SELLER') return notFound();

  const seller = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      orders: { include: { orderItems: { include: { product: true } } } },
      cartItems: true
    }
  });

  const products = await prisma.product.findMany({
    where: { sellerId: seller?.id },
    include: { images: true }
  });

  return (
    <main className="container py-10">
      <div className="space-y-8">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card">
          <h1 className="text-3xl font-semibold text-slate-900">Seller dashboard</h1>
          <p className="mt-2 text-slate-600">Manage your products, earnings, and incoming orders.</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm text-slate-500">My products</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{products.length}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Orders</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{seller?.orders.length ?? 0}</p>
            </div>
          </div>
        </section>
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-slate-900">My products</h2>
            <Link href="/products" className="text-sm text-brand-600 hover:underline">
              Add new
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div key={product.id} className="rounded-3xl border border-slate-200 p-4">
                <img src={product.images[0]?.url ?? 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80'} alt={product.name} className="h-40 w-full rounded-3xl object-cover" />
                <div className="mt-4 space-y-2">
                  <p className="font-semibold text-slate-900">{product.name}</p>
                  <p className="text-sm text-slate-500">₹{(product.price * (1 - product.discount / 100)).toFixed(0)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
