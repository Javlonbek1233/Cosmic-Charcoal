import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, HelpCircle, ArrowRight, Zap, Play, Terminal } from "lucide-react";
import { PRICING_TIERS } from "../data";
import { PricingTier } from "../types";

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [checkoutSim, setCheckoutSim] = useState<{ [key: string]: boolean }>({});
  const [loadingCard, setLoadingCard] = useState<string | null>(null);

  const handleCheckoutSim = (tierName: string) => {
    setLoadingCard(tierName);
    setTimeout(() => {
      setLoadingCard(null);
      setCheckoutSim(prev => ({ ...prev, [tierName]: true }));
      setTimeout(() => {
        setCheckoutSim(prev => ({ ...prev, [tierName]: false }));
      }, 3500);
    }, 1200);
  };

  return (
    <section 
      id="pricing" 
      className="py-32 px-6 relative bg-dark-bg overflow-hidden border-b border-white/5"
    >
      {/* Visual neon light guides */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>Developer first transparent scaling</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-white mb-4 uppercase leading-none">
            Simple Pricing <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-glow-purple">
              PRECOMPOSITIONS CONFIGURED.
            </span>
          </h2>
          
          <p className="text-sm text-white/40 leading-relaxed mb-8">
            Start completely for free. Pay only for what you scale under our distributed edge billing nodes.
          </p>

          {/* Inline Billing Toggle Button */}
          <div className="inline-flex items-center gap-2 bg-zinc-950 p-1.5 rounded-full border border-white/8 relative">
            <button
              id="billing-monthly-btn"
              onClick={() => setBillingCycle("monthly")}
              className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors ${
                billingCycle === "monthly" ? "text-white" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {billingCycle === "monthly" && (
                <motion.span
                  layoutId="billingActive"
                  className="absolute inset-0 bg-zinc-900 border border-white/5 rounded-full z-0"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">Monthly billing</span>
            </button>
            <button
              id="billing-yearly-btn"
              onClick={() => setBillingCycle("yearly")}
              className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors ${
                billingCycle === "yearly" ? "text-white" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {billingCycle === "yearly" && (
                <motion.span
                  layoutId="billingActive"
                  className="absolute inset-0 bg-zinc-900 border border-white/5 rounded-full z-0"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                Annual billing
                <span className="bg-purple-500/10 text-purple-300 px-1.5 py-0.5 rounded-full text-[9px] border border-purple-500/20 uppercase tracking-wide">
                  Save 20%
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {PRICING_TIERS.map((tier) => {
            const price = billingCycle === "yearly" ? tier.priceYearly : tier.priceMonthly;
            const originalPrice = billingCycle === "yearly" ? tier.priceMonthly : null;
            const isPopular = tier.popular;

            return (
              <div
                id={`pricing-card-${tier.id}`}
                key={tier.id}
                onMouseEnter={() => setHoveredCard(tier.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`relative rounded-[2rem] border bg-white/5 transition-all duration-300 p-8 flex flex-col justify-between overflow-hidden ${
                  isPopular 
                    ? "border-purple-500/40 shadow-[0_0_40px_rgba(139,92,246,0.1)] " 
                    : "border-white/10 hover:border-white/20"
                } ${hoveredCard === tier.id ? "scale-[1.01]" : "scale-100"}`}
              >
                {/* Visual accent glow for popular tier */}
                {isPopular && (
                  <>
                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500" />
                    <div className="absolute top-0 right-1/4 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
                    <span className="absolute top-4 right-4 bg-purple-500/10 text-purple-300 text-[10px] font-mono font-bold tracking-wider uppercase border border-purple-500/30 px-3 py-1 rounded-full">
                      Highly Requested
                    </span>
                  </>
                )}

                {/* Left indicators or specs */}
                <div className="mb-8 text-left">
                  <h3 className="text-xl font-bold text-white mb-2 font-sans flex items-center gap-2">
                    {tier.name}
                    {!isPopular && !tier.priceMonthly && (
                      <span className="text-[10px] font-mono text-zinc-500 capitalize bg-zinc-900 border border-white/5 px-2 py-0.5 rounded">
                        Developer Sandbox
                      </span>
                    )}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed mb-6">
                    {tier.description}
                  </p>

                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-extrabold text-white font-sans tracking-tight">
                      ${price}
                    </span>
                    <span className="text-zinc-500 text-sm font-sans font-medium">
                      / month
                    </span>
                    {originalPrice && (
                      <span className="text-xs text-zinc-600 line-through font-mono ml-2">
                        Was ${originalPrice}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-zinc-650 font-mono block">
                    {billingCycle === "yearly" ? "Billed annually ($" + price * 12 + "/yr)" : "Cancel anytime"}
                  </span>
                </div>

                {/* Interactive Simulation Action Button */}
                <div className="mb-8 relative z-10 w-full">
                  <button
                    id={`pricing-action-${tier.id}`}
                    onClick={() => handleCheckoutSim(tier.name)}
                    disabled={loadingCard !== null || checkoutSim[tier.name]}
                    className={`w-full py-4 rounded-full font-black text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-inner border relative overflow-hidden ${
                      isPopular
                        ? "bg-white text-black border-white hover:bg-white/90"
                        : "bg-white/10 text-white border-white/10 hover:bg-white/15"
                    }`}
                  >
                    {loadingCard === tier.name ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4 text-zinc-450" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Acquiring Cloud Assets</span>
                      </span>
                    ) : checkoutSim[tier.name] ? (
                      <span className="flex items-center gap-1.5 text-emerald-400">
                        <Check className="w-4 h-4" />
                        <span>Sandbox Provisioned Successfully!</span>
                      </span>
                    ) : (
                      <>
                        <span>{tier.ctaText}</span>
                        <ArrowRight className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
                      </>
                    )}
                  </button>
                  
                  {/* Local Simulated Checkout Message Slider */}
                  <AnimatePresence>
                    {checkoutSim[tier.name] && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute left-0 right-0 top-14 p-3 rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-[11px] font-mono text-emerald-400 font-medium text-center shadow-md z-20"
                      >
                        ⚡ Node cluster up at <span className="underline">aether-node-88a2.dev</span>. Credentials generated in memory console.
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Highlights features checklist */}
                <div className="border-t border-white/5 pt-8 flex-grow text-left">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-500 uppercase block mb-4">
                    Capabilities Included ({tier.features.length})
                  </span>
                  
                  <ul className="space-y-3.5 mb-8">
                    {tier.features.map((feat, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-sm text-zinc-400 leading-normal">
                        <Check className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Sub-specifications table block */}
                <div className="border-t border-white/5 pt-6 mt-auto">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                    <div className="text-left">
                      <span className="text-[9px] font-mono text-zinc-600 uppercase block">Edge Storage</span>
                      <span className="text-xs font-semibold text-zinc-300 font-mono">{tier.specs.storage}</span>
                    </div>
                    <div className="text-left">
                      <span className="text-[9px] font-mono text-zinc-600 uppercase block">Bandwidth Cap</span>
                      <span className="text-xs font-semibold text-zinc-300 font-mono">{tier.specs.bandwidth}</span>
                    </div>
                    <div className="text-left">
                      <span className="text-[9px] font-mono text-zinc-600 uppercase block">Team Limit</span>
                      <span className="text-xs font-semibold text-zinc-300 font-sans">{tier.specs.teamMembers}</span>
                    </div>
                    <div className="text-left">
                      <span className="text-[9px] font-mono text-zinc-600 uppercase block">Support SLA</span>
                      <span className="text-xs font-semibold text-zinc-300 font-sans">{tier.specs.supportLevel}</span>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
