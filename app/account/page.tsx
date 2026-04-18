import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

export default async function AccountPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return (
      <main className="container py-10">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-card">
          <h1 className="text-2xl font-semibold text-slate-900">You need to sign in</h1>
          <p className="mt-3 text-slate-600">Please sign in to access your account information and orders.</p>
          <Link href="/auth/signin" className="mt-6 inline-flex rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700">
            Sign in
          </Link>
        </div>
      </main>
    );
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      addresses: true,
      orders: {
        orderBy: { createdAt: 'desc' },
        include: { orderItems: { include: { product: true } } }
      }
    }
  });

  return (
    <main className="container py-10">
      <div className="space-y-10">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card">
          <h1 className="text-2xl font-semibold text-slate-900">Account</h1>
          <p className="mt-2 text-slate-600">Manage addresses, orders, and your personal profile.</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 p-5">
              <h2 className="text-lg font-semibold text-slate-900">Profile</h2>
              <p className="mt-3 text-sm text-slate-600">Name: {user?.name ?? 'N/A'}</p>
              <p className="text-sm text-slate-600">Email: {user?.email}</p>
              <p className="text-sm text-slate-600">Role: {user?.role}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">Addresses</h2>
                <Link href="/account" className="text-sm text-brand-600 hover:underline">
                  Manage
                </Link>
              </div>
              <div className="mt-4 space-y-4">
                {user?.addresses.length ? (
                  user.addresses.map((address) => (
                    <div key={address.id} className="rounded-3xl bg-slate-50 p-4">
                      <p className="text-sm font-semibold text-slate-900">{address.label}</p>
                      <p className="text-sm text-slate-600">{address.line1}, {address.city}, {address.state}</p>
                      <p className="text-sm text-slate-600">{address.postalCode}, {address.country}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-600">No saved addresses yet. Add one during checkout.</p>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-slate-900">Order history</h2>
            <Badge>{user?.orders.length ?? 0} orders</Badge>
          </div>
          <div className="mt-6 space-y-4">
            {user?.orders.length ? (
              user.orders.map((order) => (
                <div key={order.id} className="rounded-3xl border border-slate-200 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-semibold text-slate-900">Order #{order.id.slice(0, 8)}</p>
                    <Badge>{order.status}</Badge>
                  </div>
                  <p className="text-sm text-slate-600">Placed on {order.createdAt.toDateString()}</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                      <p>Payment {order.paymentStatus}</p>
                      <p>Method: {order.paymentMethod}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                      <p>Total: ₹{order.total.toFixed(0)}</p>
                      <p>Items: {order.orderItems.length}</p>
                    </div>
                  </div>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-700">
                      <thead>
                        <tr>
                          <th className="pb-2">Product</th>
                          <th className="pb-2">Quantity</th>
                          <th className="pb-2">Price</th>
                        </tr>
                      </thead>
                      <tbody>
                        {order.orderItems.map((item) => (
                          <tr key={item.id}>
                            <td className="py-2">{item.product.name}</td>
                            <td className="py-2">{item.quantity}</td>
                            <td className="py-2">₹{item.price.toFixed(0)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-600">No orders yet. Start shopping to place your first order.</p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
