import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const idsParam = url.searchParams.get('ids') ?? '';
  if (!idsParam) {
    const products = await prisma.product.findMany({ take: 20, include: { images: true } });
    return NextResponse.json({ products });
  }
  const ids = idsParam.split(',').filter(Boolean);
  const products = await prisma.product.findMany({
    where: { id: { in: ids } },
    include: { images: true }
  });
  return NextResponse.json({ products: products.map((product) => ({
    id: product.id,
    name: product.name,
    price: product.price,
    discount: product.discount,
    image: product.images[0]?.url ?? '',
    inventory: product.inventory
  })) });
}
