export type PackageTier = 'free' | 'pro' | 'ultimate';

export type Package = {
  id: PackageTier;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
};

export const PACKAGES: Package[] = [
  {
    id: 'free',
    name: 'Starter',
    price: '0',
    period: 'Forever',
    description: 'Get started with our free tier',
    features: ['Access to 3 free games', 'Standard quality', 'Community support'],
    cta: 'Play for Free',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '9.99',
    period: 'per month',
    description: 'Unlock the full experience',
    features: ['Unlimited game access', 'HD quality', 'Priority support', 'Exclusive content', 'No ads'],
    cta: 'Subscribe Now',
    popular: true,
  },
  {
    id: 'ultimate',
    name: 'Ultimate',
    price: '24.99',
    period: 'per month',
    description: 'Everything + family sharing',
    features: ['Everything in Pro', 'Family plan (up to 5)', '4K quality', 'Early access to new games', 'VIP support'],
    cta: 'Get Ultimate',
  },
];
