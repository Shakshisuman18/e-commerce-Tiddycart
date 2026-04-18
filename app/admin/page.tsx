import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.role || session.user.role !== 'ADMIN') return notFound();
  const [productsCount, usersCount, ordersCount, revenue] = await Promise.all([
    prisma.product.count(),
    prisma.user.count(),
    prisma.order.count(),
    prisma.order.aggregate({ _sum: { total: true } }).then((data) => data._sum.total ?? 0)
  ]);

  return (
    <main className="container py-10">
      <div className="space-y-6">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card">
          <h1 className="text-3xl font-semibold text-slate-900">Admin dashboard</h1>
          <p className="mt-2 text-slate-600">Manage products, users, and orders from a centralized admin console.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Products</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{productsCount}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Users</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{usersCount}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Orders</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{ordersCount}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Revenue</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">₹{revenue.toFixed(0)}</p>
            </div>
          </div>
        </section>
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Admin actions</h2>
              <p className="mt-2 text-slate-600">Use API routes to add, update, and remove products and orders.</p>
            </div>
            <Badge>Protected</Badge>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm text-slate-600">Add new products using /api/admin/products.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm text-slate-600">Update order statuses with /api/admin/orders.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm text-slate-600">Inspect recent customer activity and revenue trends.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
