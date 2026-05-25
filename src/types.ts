export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // name of lucide-react icon
  tag?: string;
  badge?: string;
  glowColor: string; // Tailwind hex or class info
  stats?: string;
  statsLabel?: string;
}

export interface PricingTier {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  description: string;
  features: string[];
  ctaText: string;
  popular: boolean;
  glowColor: string;
  specs: {
    storage?: string;
    bandwidth?: string;
    teamMembers?: string;
    supportLevel?: string;
  };
}

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  authorCompany: string;
  authorAvatar: string;
  verified: boolean;
  rating: number;
  metric?: {
    value: string;
    label: string;
  };
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
