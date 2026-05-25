import { useState, FormEvent } from "react";
import { Cpu, Send, Check, Heart, Github, Twitter, MessageSquare, Linkedin } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setEmail("");
      setTimeout(() => setSuccess(false), 4000);
    }, 1000);
  };

  const footerLinks = {
    Product: [
      { name: "Global Edge", href: "#features" },
      { name: "SQLite Sync", href: "#features" },
      { name: "GPU AI Router", href: "#features" },
      { name: "Usage Billing", href: "#pricing" }
    ],
    Resources: [
      { name: "Visual Whitepaper", href: "#hero" },
      { name: "Telemetry Traces", href: "#features" },
      { name: "Node CLI Tools", href: "#hero" },
      { name: "API Reference", href: "#hero" }
    ],
    Company: [
      { name: "Core Architecture", href: "#hero" },
      { name: "We Are Hiring", href: "#hero" },
      { name: "Security Auditing", href: "#faq" },
      { name: "Stripe Integrations", href: "#pricing" }
    ],
    Legal: [
      { name: "Service Level SLAs", href: "#pricing" },
      { name: "Data Processing Agreement", href: "#faq" },
      { name: "Terms of Execution", href: "#" },
      { name: "Privacy Protocol", href: "#" }
    ]
  };

  return (
    <footer id="aether-footer" className="bg-black/95 pt-20 pb-12 px-6 border-t border-white/5 relative overflow-hidden text-left">
      {/* Visual background highlights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-violet-500/10 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Newsletter subscription form and branding info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          <div className="lg:col-span-5 flex flex-col items-start gap-4 text-left">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center border border-white/20 shadow-[0_0_15px_rgba(124,58,237,0.3)]">
                <Cpu className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="font-sans font-bold text-base tracking-wider text-white">
                AETHER PROTOCOL
              </span>
            </div>
            
            <p className="text-zinc-500 text-sm max-w-sm leading-relaxed font-sans">
              Distributed serverless WASM isolates running with globally synchronized active-active SQLite replicas. Engineered for Stripe usage models, Linear velocity, and Apple stability.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3.5 mt-2">
              <a href="#" className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-500 hover:text-white hover:border-white/10 transition-all hover:scale-105" aria-label="X Profile">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-500 hover:text-white hover:border-white/10 transition-all hover:scale-105" aria-label="GitHub Repository">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-500 hover:text-white hover:border-white/10 transition-all hover:scale-105" aria-label="Discord Channel">
                <MessageSquare className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-500 hover:text-white hover:border-white/10 transition-all hover:scale-105" aria-label="LinkedIn Profile">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col items-start lg:items-end gap-4 text-left lg:text-right">
            <div className="text-left max-w-sm">
              <span className="text-sm font-bold text-white block mb-1">
                Bridge node updates in your inbox.
              </span>
              <span className="text-xs text-zinc-500 leading-normal block mb-4">
                Receive sub-millisecond core engine updates, deployment templates, and security briefings directly from our research lab.
              </span>
            </div>

            {/* Simulated Newsletter Form */}
            <form onSubmit={handleSubmit} className="w-full max-w-sm flex items-stretch gap-2">
              <input
                id="footer-email-input"
                type="email"
                placeholder="developer@infrastructure.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitting || success}
                className="flex-grow px-5 py-3.5 rounded-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-white font-sans text-white text-xs transition-colors focus:outline-none"
                required
              />
              <button
                id="footer-subscribe-btn"
                type="submit"
                disabled={submitting || success}
                className={`px-5 rounded-full flex items-center justify-center gap-1.5 font-black text-xs uppercase tracking-widest transition-all duration-300 ${
                  success
                    ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                    : "bg-white text-black hover:bg-white/90 border border-white"
                }`}
              >
                {success ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Bridge Bound</span>
                  </>
                ) : submitting ? (
                  <svg className="animate-spin h-3.5 w-3.5 text-black" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

        {/* Foot links lists grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-b border-white/5">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="flex flex-col gap-4 text-left">
              <span className="text-xs font-black tracking-widest text-zinc-650 uppercase">
                {category}
              </span>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      id={`footer-link-${link.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                      href={link.href}
                      className="text-xs text-zinc-500 hover:text-zinc-200 transition-colors font-sans"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Real-time Human Node Status & Legal Credit */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] text-zinc-600">
          
          {/* Literal status update */}
          <div className="flex items-center gap-2 bg-zinc-950 px-3.5 py-1.5 rounded-full border border-white/5 shrink-0 select-none">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span>
              SYSTEM STATUS: OPERATIONAL (182 global PoPs active | Avg Latency: 8.4ms)
            </span>
          </div>

          <div className="text-center md:text-right flex items-center gap-1 flex-wrap justify-center">
            <span>© 2026 Aether Core, Inc. All executions compiled. Designed around</span>
            <span className="text-zinc-400 font-bold">Stripe</span>
            <span>+</span>
            <span className="text-zinc-400 font-bold">Linear</span>
            <span>velocity. Crafted with</span>
            <Heart className="w-3 h-3 text-[#ec4899] fill-[#ec4899] shrink-0" />
          </div>

        </div>

      </div>
    </footer>
  );
}
