import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { stripe } from '@/lib/stripe';
import { checkoutSchema } from '@/lib/validators';

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: { cartItems: { include: { product: true } }, addresses: true }
  });
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
  const body = await request.json();
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0].message }, { status: 400 });
  }

  const address = user.addresses.find((address) => address.id === parsed.data.addressId);
  if (!address) {
    return NextResponse.json({ error: 'Shipping address not found' }, { status: 404 });
  }

  const items = user.cartItems;
  if (!items.length) {
    return NextResponse.json({ error: 'Your cart is empty' }, { status: 400 });
  }

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.product.price * (1 - item.product.discount / 100), 0);
  const shipping = 50;
  const total = subtotal + shipping;
  const paymentMethod = parsed.data.paymentMethod === 'cod' ? 'COD' : 'Card';
  const paymentStatus = parsed.data.paymentMethod === 'cod' ? 'COD' : 'PENDING';

  const order = await prisma.order.create({
    data: {
      userId: user.id,
      addressId: address.id,
      subtotal,
      shipping,
      discount: 0,
      total,
      paymentMethod,
      paymentStatus,
      orderItems: {
        create: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price * (1 - item.product.discount / 100)
        }))
      }
    }
  });

  await prisma.cartItem.deleteMany({ where: { userId: user.id } });

  if (parsed.data.paymentMethod === 'card') {
    if (!stripe) {
      return NextResponse.json({ error: 'Stripe is not configured' }, { status: 500 });
    }

    const origin = new URL(request.url).origin;
    const sessionCheckout = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: items.map((item) => ({
        price_data: {
          currency: 'inr',
          product_data: { name: item.product.name },
          unit_amount: Math.round(item.product.price * (1 - item.product.discount / 100) * 100)
        },
        quantity: item.quantity
      })),
      mode: 'payment',
      success_url: `${origin}/account?status=success`,
      cancel_url: `${origin}/checkout?status=canceled`
    });

    return NextResponse.json({ success: true, checkoutUrl: sessionCheckout.url });
  }

  return NextResponse.json({ success: true });
}
