// Service Stripe pour la gestion des abonnements

import Stripe from 'stripe';

/**
 * Crée une instance Stripe avec la clé API
 */
export function getStripeClient(stripeSecretKey: string): Stripe {
  return new Stripe(stripeSecretKey || '', {
    apiVersion: '2023-10-16',
  });
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  interval: 'month' | 'year';
  features: string[];
}

export const PLANS: SubscriptionPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 29,
    currency: 'eur',
    interval: 'month',
    features: [
      '1 canal de messagerie',
      '500 messages/mois',
      'Support email',
      'Dashboard de base',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 79,
    currency: 'eur',
    interval: 'month',
    features: [
      '3 canaux de messagerie',
      '2000 messages/mois',
      'Support prioritaire',
      'Dashboard avancé',
      'Intégration Google Sheets',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 199,
    currency: 'eur',
    interval: 'month',
    features: [
      'Canaux illimités',
      'Messages illimités',
      'Support dédié',
      'Dashboard personnalisé',
      'Toutes les intégrations',
      'API personnalisée',
    ],
  },
];

/**
 * Crée un customer Stripe
 */
export async function createStripeCustomer(
  stripeClient: Stripe,
  email: string,
  name?: string
): Promise<Stripe.Customer> {
  return await stripeClient.customers.create({
    email,
    name,
    metadata: {},
  });
}

/**
 * Crée une session de checkout Stripe avec lookup_key
 */
export async function createCheckoutSession(
  stripeClient: Stripe,
  customerId: string | null,
  lookupKey: string,
  successUrl: string,
  cancelUrl: string
): Promise<Stripe.Checkout.Session> {
  // Récupère le price par lookup_key
  const prices = await stripeClient.prices.list({
    lookup_keys: [lookupKey],
    expand: ['data.product'],
  });

  if (!prices.data.length) {
    throw new Error(`Price with lookup_key ${lookupKey} not found`);
  }

  const sessionParams: Stripe.Checkout.SessionCreateParams = {
    billing_address_collection: 'auto',
    payment_method_types: ['card'],
    line_items: [
      {
        price: prices.data[0].id,
        quantity: 1,
      },
    ],
    mode: 'subscription',
    success_url: successUrl,
    cancel_url: cancelUrl,
  };

  if (customerId) {
    sessionParams.customer = customerId;
  }

  return await stripeClient.checkout.sessions.create(sessionParams);
}

/**
 * Crée un portal de gestion d'abonnement Stripe
 */
export async function createPortalSession(
  stripeClient: Stripe,
  customerId: string,
  returnUrl: string
): Promise<Stripe.BillingPortal.Session> {
  return await stripeClient.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
}

/**
 * Annule un abonnement
 */
export async function cancelSubscription(
  stripeClient: Stripe,
  subscriptionId: string
): Promise<Stripe.Subscription> {
  return await stripeClient.subscriptions.cancel(subscriptionId);
}

/**
 * Met à jour un abonnement
 */
export async function updateSubscription(
  stripeClient: Stripe,
  subscriptionId: string,
  newPriceId: string
): Promise<Stripe.Subscription> {
  const subscription = await stripeClient.subscriptions.retrieve(subscriptionId);
  
  return await stripeClient.subscriptions.update(subscriptionId, {
    items: [
      {
        id: subscription.items.data[0].id,
        price: newPriceId,
      },
    ],
    proration_behavior: 'create_prorations',
  });
}

/**
 * Récupère les informations d'un abonnement
 */
export async function getSubscription(
  stripeClient: Stripe,
  subscriptionId: string
): Promise<Stripe.Subscription> {
  return await stripeClient.subscriptions.retrieve(subscriptionId);
}

