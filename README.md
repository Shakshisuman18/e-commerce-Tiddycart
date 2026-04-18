# Next.js E-commerce Store

A full-stack modern e-commerce application built with Next.js App Router, TypeScript, Tailwind CSS, Prisma, PostgreSQL, NextAuth, Stripe, and Zustand.

## Features

- Authentication: email/password + Google OAuth
- Role-based access: User, Admin, Seller
- Products, categories, search, filters, sorting
- Cart, wishlist, checkout, orders, reviews
- Admin dashboard for product/user/order management
- Seller dashboard for product and order tracking
- Responsive design with Tailwind UI components
- Stripe payment and COD support

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a PostgreSQL database and set environment variables in `.env`.

3. Generate Prisma client and migrate schema:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   npx ts-node --transpile-only prisma/seed.ts
   ```

4. Run development server:
   ```bash
   npm run dev
   ```

## Environment Variables

Copy `.env.example` to `.env` and fill in values.

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
``` 
