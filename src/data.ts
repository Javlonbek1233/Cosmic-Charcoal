import { FeatureItem, PricingTier, Testimonial, FAQItem } from "./types";

export const PARTNERS = [
  { name: 'Stripe', logoId: 'stripe' },
  { name: 'Linear', logoId: 'linear' },
  { name: 'Apple', logoId: 'apple' },
  { name: 'Vercel', logoId: 'vercel' },
  { name: 'Figma', logoId: 'figma' },
  { name: 'Supabase', logoId: 'supabase' }
];

export const FEATURES: FeatureItem[] = [
  {
    id: "f1",
    title: "Instant Edge Cold Starts",
    description: "Execute serverless edge functions in 0.8ms globally. Compiles lightweight WASM modules across our global edge grid.",
    iconName: "Cpu",
    tag: "Edge Core",
    badge: "0.8ms Core",
    glowColor: "from-purple-500/20 to-indigo-500/10",
    stats: "0.8ms",
    statsLabel: "Average boot time"
  },
  {
    id: "f2",
    title: "AI Agent Routing API",
    description: "Built-in intelligence paths that route model requests to the lowest latency provider with automatic fallback and context compression.",
    iconName: "BrainCircuit",
    tag: "Intelligence",
    badge: "Built-in LLMs",
    glowColor: "from-blue-500/20 to-cyan-500/10",
    stats: "78%",
    statsLabel: "GPU token cost savings"
  },
  {
    id: "f3",
    title: "State Sync Node DB",
    description: "Active-active globally synchronized SQLite storage. Conflict-free replicated data types sync edge databases automatically.",
    iconName: "Database",
    tag: "Global Database",
    badge: "Realtime Sync",
    glowColor: "from-emerald-500/20 to-teal-500/10",
    stats: "99.999%",
    statsLabel: "Database uptime"
  },
  {
    id: "f4",
    title: "Visual Architecture Lab",
    description: "Skip complex configuration files. Draw and connect infrastructure modules in our virtual canvas to provision clusters in seconds.",
    iconName: "LayoutSubtitles",
    tag: "Visual Workspace",
    glowColor: "from-pink-500/20 to-rose-500/10",
    stats: "10x",
    statsLabel: "Shorter deployment cycles"
  },
  {
    id: "f5",
    title: "Microsecond Telemetry",
    description: "Real-time flamegraphs and active debugging logs that catch exceptions on raw network streams before they hit user frames.",
    iconName: "Activity",
    tag: "Telemetry",
    badge: "No Overhead",
    glowColor: "from-amber-500/20 to-orange-500/10",
    stats: "15μs",
    statsLabel: "Trace capture latency"
  },
  {
    id: "f6",
    title: "Stripe-Guided Billing Nodes",
    description: "Connect payment gateways with single-line imports. Native ledger tracking and usage accounting baked directly into runtime frames.",
    iconName: "CreditCard",
    tag: "Monetization",
    glowColor: "from-indigo-500/20 to-blue-500/10",
    stats: "1-Click",
    statsLabel: "Billing logic assembly"
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "p1",
    name: "Sandbox",
    priceMonthly: 0,
    priceYearly: 0,
    description: "Ideal for crafting prototypes and personal utility functions with visual logs.",
    ctaText: "Launch Dev Box",
    popular: false,
    glowColor: "rgba(255, 255, 255, 0.05)",
    features: [
      "Up to 50,000 monthly requests",
      "1 Sync edge database cluster",
      "WASM Node runtimes only",
      "1-day trace log persistence",
      "Community Support channels"
    ],
    specs: {
      storage: "1 GB",
      bandwidth: "10 GB",
      teamMembers: "1 Dev",
      supportLevel: "Discord"
    }
  },
  {
    id: "p2",
    name: "Aether Pro",
    priceMonthly: 24,
    priceYearly: 19,
    description: "The sweet spot for growing startups needing global scaling and AI agent features.",
    ctaText: "Get Pro API Access",
    popular: true,
    glowColor: "rgba(192, 132, 252, 0.15)",
    features: [
      "Up to 15,000,000 requests",
      "10 Globally synchronized DBs",
      "Unlimited AI agent paths & routing",
      "Custom domain support with TLS",
      "30-day rich visual query logs",
      "Dedicated high-speed edge channels"
    ],
    specs: {
      storage: "50 GB",
      bandwidth: "1 TB",
      teamMembers: "5 Team seats",
      supportLevel: "Priority (6hr)"
    }
  },
  {
    id: "p3",
    name: "Enterprise Core",
    priceMonthly: 120,
    priceYearly: 99,
    description: "Isolated architecture, dedicated clusters, and custom contracts for corporate workloads.",
    ctaText: "Schedule Architecture Review",
    popular: false,
    glowColor: "rgba(96, 165, 251, 0.15)",
    features: [
      "Custom request & bandwidth caps",
      "Fully isolated multi-tenant VPC",
      "Custom Service Level Agreements (SLA)",
      "Continuous compliance tracing (HIPAA)",
      "Preloaded GPU routing dedicated server",
      "24/7 Phone & Slack dedicated engineer"
    ],
    specs: {
      storage: "Unlimited",
      bandwidth: "Custom",
      teamMembers: "Unlimited",
      supportLevel: "Dedicated 24/7"
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote: "We migrated our core token ingestion pipelines to Aether of late. Our performance increased ten-fold overnight, while our operational cloud ledger bills dropped 73%.",
    authorName: "Sarah Jenkins",
    authorRole: "Director of Core Infrastructure",
    authorCompany: "Vercel",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    verified: true,
    rating: 5,
    metric: {
      value: "10x",
      label: "Faster Ingestion"
    }
  },
  {
    id: "t2",
    quote: "Building distributed sync on standard cloud layers is painful. Aether does all the SQLite replication underneath silently. It's the most polished developer experience in years.",
    authorName: "Marcus Aurelius",
    authorRole: "Lead Design Architect",
    authorCompany: "Linear Lab",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    verified: true,
    rating: 5,
    metric: {
      value: "0.8ms",
      label: "Node Sync Latency"
    }
  },
  {
    id: "t3",
    quote: "Their Stripe billing nodes let us roll out dynamic usage billing to a base of 40,000 corporate APIs in. We skipped building our billing pipelines entirely.",
    authorName: "Kenzo Tanaka",
    authorRole: "SVP of Engineering",
    authorCompany: "Stripe APAC",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    verified: true,
    rating: 5,
    metric: {
      value: "4 hrs",
      label: "Time to Deploy"
    }
  },
  {
    id: "t4",
    quote: "Aether's visual telemetry dashboard catches memory leaks that our heavy diagnostics clients completely missed. It's safe to say this is our new standard deployment module.",
    authorName: "Helena Rostova",
    authorRole: "VP of Dev Platform",
    authorCompany: "Supabase Corp",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80",
    verified: true,
    rating: 5,
    metric: {
      value: "15μs",
      label: "Leak Trace Capture"
    }
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq1",
    category: "Architecture",
    question: "What makes Aether faster than conventional cloud providers?",
    answer: "Aether bypasses heavy container cold starts entirely. We leverage lightweight V8/Wasm isolates deployed on bare-metal edge nodes. Instead of spinup cycles taking 400ms to 2s, Aether instances bootstrap in exactly 0.8ms, allowing immediate request execution on raw routing streams."
  },
  {
    id: "faq2",
    category: "Data Integrity",
    question: "How do edge global databases handle asynchronous double-writes?",
    answer: "Aether edge databases utilize mathematically refined Conflict-Free Replicated Data Types (CRDTs) inside custom global SQL engines. Writes undergo a consensus synchronization protocol that merges edits deterministically based on logical timestamp vectors, preventing split-brain datastore corruption."
  },
  {
    id: "faq3",
    category: "AI Engine",
    question: "Can we plug in our own premium LLM keys and configurations?",
    answer: "Absolutely. Aether AI Orchestrator accepts custom keys for OpenAI, Anthropic, Gemini, and local weights. By keeping requests server-side, Aether cleans, caches, and securely routes prompt vectors without leaking secret keys to open browser client streams."
  },
  {
    id: "faq4",
    category: "Migration",
    question: "What frameworks are natively supported on your visual compiler?",
    answer: "Our edge compiler supports all modern Web and JS frameworks: Next.js, Vite (React/Vue/Svelte), Astro, Qwik, and SolidJS. You can connect your GitHub repositories, and our compiler automatically builds and routes assets to Edge CDNs and dynamic WASM functions."
  },
  {
    id: "faq5",
    category: "Security",
    question: "Is are my serverless instances isolated from other tenants?",
    answer: "Yes. Every isolate is securely sandboxed in strict ring-level kernel boundaries. Your code is protected by our memory isolation engine which prevents CPU side-channel leaks, combined with custom TLS/TLS1.3 encryption tunnels automatically generated on all custom domains."
  }
];
