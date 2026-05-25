import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, Star, Award, ChevronRight, MessageSquare, ShieldCheck } from "lucide-react";
import { TESTIMONIALS } from "../data";
import { Testimonial } from "../types";

export default function Testimonials() {
  const [activeId, setActiveId] = useState<string>("t1");
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const activeTestimonial = TESTIMONIALS.find(t => t.id === activeId) || TESTIMONIALS[0];

  return (
    <section 
      id="testimonials" 
      className="py-32 px-6 relative bg-dark-bg overflow-hidden border-b border-white/5"
    >
      {/* Background radial glows */}
      <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header content section with descriptive highlights */}
        <div className="text-center max-w-2xl mx-auto mb-20 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Developer feedback & validation</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-white mb-4 uppercase leading-none">
            Developer Consensus <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-glow-blue">
              NATURAL VALIDATION.
            </span>
          </h2>
          
          <p className="text-sm text-white/40 leading-relaxed">
            Leading engineering organizations and startup founders rely on Aether's microsecond sandboxes for high-availability database and web asset pipelines.
          </p>
        </div>

        {/* Spotlight Showcase & Side Grid Navigation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Case Study Spotlight Block (Lines 5 to 7 of the grid) */}
          <div className="lg:col-span-7 bg-white/5 rounded-[2rem] border border-white/10 p-8 flex flex-col justify-between relative overflow-hidden backdrop-blur-md">
            {/* Gloss light accent line */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-6 text-left"
              >
                {/* Micro Verified Badge */}
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-mono font-semibold">
                    <ShieldCheck className="w-4.5 h-4.5 text-indigo-400" />
                    <span>VERIFIED OUTCOME CREDENTIAL</span>
                  </div>
                  
                  {/* Rating Stars */}
                  <div className="flex items-center gap-0.5">
                    {[...Array(activeTestimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Big Quote Accent */}
                <Quote className="w-10 h-10 text-zinc-800 shrink-0 mb-[-12px]" />

                {/* Core quote block */}
                <blockquote className="text-xl sm:text-2xl font-medium tracking-tight text-white leading-relaxed font-sans italic">
                  "{activeTestimonial.quote}"
                </blockquote>

                {/* Specific Metric Breakdown Cards */}
                {activeTestimonial.metric && (
                  <div className="inline-flex max-w-xs items-center gap-4 bg-zinc-900 border border-white/5 rounded-xl p-4 mt-4">
                    <div className="w-11 h-11 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                      <Award className="w-6 h-6 text-indigo-400 animate-pulse" />
                    </div>
                    <div>
                      <span className="text-2xl font-extrabold font-mono text-white block">
                        {activeTestimonial.metric.value}
                      </span>
                      <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider block">
                        {activeTestimonial.metric.label}
                      </span>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Author Profile Footer bar */}
            <div className="border-t border-white/5 pt-6 mt-12 flex items-center gap-4">
              <img
                src={activeTestimonial.authorAvatar}
                alt={activeTestimonial.authorName}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full border border-white/10 filter saturate-75 brightness-95"
              />
              <div className="text-left">
                <span className="text-sm font-bold text-white block">
                  {activeTestimonial.authorName}
                </span>
                <span className="text-xs text-zinc-500 font-medium">
                  {activeTestimonial.authorRole} at <span className="text-zinc-300 font-semibold">{activeTestimonial.authorCompany}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Grid click items */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {TESTIMONIALS.map((test) => {
              const isActive = test.id === activeId;
              const isHovered = hoveredCard === test.id;

              return (
                <button
                  id={`testimonial-selector-${test.id}`}
                  key={test.id}
                  onClick={() => setActiveId(test.id)}
                  onMouseEnter={() => setHoveredCard(test.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className={`w-full p-5 rounded-[1.5rem] border text-left transition-all duration-300 relative overflow-hidden flex items-center justify-between group ${
                    isActive
                      ? "bg-white/10 border-white/20 shadow-[0_4px_25px_rgba(255,255,255,0.05)]"
                      : "bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/8"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={test.authorAvatar}
                      alt={test.authorName}
                      referrerPolicy="no-referrer"
                      className={`w-10 h-10 rounded-full border transition-all duration-300 ${
                        isActive ? "border-white saturate-100" : "border-white/5 saturate-50"
                      }`}
                    />
                    <div>
                      <span className="text-sm font-bold text-white block group-hover:text-indigo-200 transition-colors">
                        {test.authorName}
                      </span>
                      <span className="text-xs text-white/40">
                        {test.authorRole} — {test.authorCompany}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {test.metric && (
                      <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded border border-indigo-400/20">
                        {test.metric.value}
                      </span>
                    )}
                    <ChevronRight className={`w-4 h-4 text-zinc-650 transition-transform ${
                      isActive || isHovered ? "translate-x-1 text-white" : ""
                    }`} />
                  </div>
                  
                  {/* Micro hover background indicator */}
                  {!isActive && isHovered && (
                    <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-zinc-600" />
                  )}
                  {isActive && (
                    <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                  )}
                </button>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
