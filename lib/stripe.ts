import Stripe from 'stripe';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

export const stripe = stripeSecretKey
  ? new Stripe(stripeSecretKey, {
      apiVersion: (process.env.STRIPE_API_VERSION ?? '2022-11-15') as '2022-11-15'
    })
  : null;

