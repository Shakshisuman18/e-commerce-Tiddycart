import { PrismaClient } from '@prisma/client';
import pkg from 'bcryptjs';
const { hash } = pkg;

const prisma = new PrismaClient();

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.wishlistItem.deleteMany();
  await prisma.review.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.address.deleteMany();
  await prisma.user.deleteMany();

  const categories = await prisma.category.createMany({
    data: [
      { name: 'Clothing', slug: 'clothing', description: 'Apparel and fashion essentials' },
      { name: 'Electronics', slug: 'electronics', description: 'Gadgets and devices' },
      { name: 'Beauty', slug: 'beauty', description: 'Skincare and grooming' },
      { name: 'Home', slug: 'home', description: 'Kitchen and home essentials' },
      { name: 'Groceries', slug: 'groceries', description: 'Fresh food and daily essentials' },
      { name: 'Grooming', slug: 'grooming', description: 'Personal care and hygiene products' }
    ]
  });

  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@store.com',
      hashedPassword: await hash('Admin123!', 10),
      role: 'ADMIN'
    }
  });

  const seller = await prisma.user.create({
    data: {
      name: 'Store Seller',
      email: 'seller@store.com',
      hashedPassword: await hash('Seller123!', 10),
      role: 'SELLER'
    }
  });

  const customer = await prisma.user.create({
    data: {
      name: 'Customer User',
      email: 'customer@store.com',
      hashedPassword: await hash('Customer123!', 10),
      role: 'USER',
      addresses: {
        create: [
          {
            label: 'Home',
            line1: '12 Main Street',
            city: 'Chennai',
            state: 'Tamil Nadu',
            postalCode: '600001',
            country: 'India',
            phone: '9876543210',
            isDefault: true
          }
        ]
      }
    }
  });

  const categoriesData = await prisma.category.findMany();

  const products = await prisma.product.createMany({
    data: [
      {
        name: 'Men Tech T-Shirt',
        slug: 'men-tech-tshirt',
        description: 'Comfortable performance tee for everyday wear.',
        categoryId: categoriesData.find((cat) => cat.slug === 'clothing')!.id,
        brand: 'FlexFit',
        price: 799,
        discount: 20,
        rating: 4.5,
        inventory: 120,
        featured: true,
        tags: 'men,tshirt,fashion'
      },
      {
        name: 'Wireless Earphones Pro',
        slug: 'wireless-earphones-pro',
        description: 'Noise-cancelling earbuds with long battery life.',
        categoryId: categoriesData.find((cat) => cat.slug === 'electronics')!.id,
        brand: 'NovaSound',
        price: 2499,
        discount: 15,
        rating: 4.4,
        inventory: 45,
        featured: true,
        tags: 'audio,wireless,gadgets',
        sellerId: seller.id
      },
      {
        name: 'Hydrating Face Cream',
        slug: 'hydrating-face-cream',
        description: 'Daily moisturizer for radiant, healthy skin.',
        categoryId: categoriesData.find((cat) => cat.slug === 'beauty')!.id,
        brand: 'SkinGlow',
        price: 599,
        discount: 10,
        rating: 4.7,
        inventory: 80,
        featured: true,
        tags: 'skincare,beauty'
      },
      {
        name: 'Ceramic Cookware Set',
        slug: 'ceramic-cookware-set',
        description: 'Non-stick cookware set for modern kitchens.',
        categoryId: categoriesData.find((cat) => cat.slug === 'home')!.id,
        brand: 'HomeChef',
        price: 3499,
        discount: 25,
        rating: 4.3,
        inventory: 35,
        featured: false,
        tags: 'kitchen,home'
      },
      {
        name: 'Organic Fresh Fruits Basket',
        slug: 'organic-fruits-basket',
        description: 'Fresh seasonal fruits delivered to your doorstep.',
        categoryId: categoriesData.find((cat) => cat.slug === 'groceries')!.id,
        brand: 'FarmFresh',
        price: 899,
        discount: 15,
        rating: 4.6,
        inventory: 50,
        featured: true,
        tags: 'organic,fresh,fruits'
      },
      {
        name: 'Premium Beard Oil',
        slug: 'premium-beard-oil',
        description: 'Natural beard oil for healthy and soft beard.',
        categoryId: categoriesData.find((cat) => cat.slug === 'grooming')!.id,
        brand: 'BeardCare',
        price: 499,
        discount: 10,
        rating: 4.4,
        inventory: 75,
        featured: true,
        tags: 'beard,oil,grooming'
      }
    ]
  });

  const createdProducts = await prisma.product.findMany();

  await prisma.productImage.createMany({
    data: [
      { productId: createdProducts[0].id, url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80' },
      { productId: createdProducts[0].id, url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80' },
      { productId: createdProducts[1].id, url: 'https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=900&q=80' },
      { productId: createdProducts[1].id, url: 'https://images.unsplash.com/photo-1517430816045-df4b7de01108?auto=format&fit=crop&w=900&q=80' },
      { productId: createdProducts[2].id, url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80' },
      { productId: createdProducts[2].id, url: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=80' },
      { productId: createdProducts[3].id, url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80' },
      { productId: createdProducts[4].id, url: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=900&q=80' },
      { productId: createdProducts[5].id, url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80' }
    ]
  });

  await prisma.review.create({
    data: {
      userId: customer.id,
      productId: createdProducts[0].id,
      rating: 5,
      comment: 'Super comfortable and perfect fit for everyday wear.'
    }
  });

  await prisma.cartItem.create({
    data: {
      userId: customer.id,
      productId: createdProducts[1].id,
      quantity: 1
    }
  });

  console.log('Seed data created. Admin:', admin.email, 'Seller:', seller.email, 'Customer:', customer.email);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
