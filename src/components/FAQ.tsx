import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, ChevronRight, HelpCircle as HelpIcon, FileText } from "lucide-react";
import { FAQS } from "../data";
import { FAQItem } from "../types";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq1");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(FAQS.map(item => item.category)))];

  const filteredFaqs = activeCategory === "All"
    ? FAQS
    : FAQS.filter(item => item.category === activeCategory);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section 
      id="faq" 
      className="py-32 px-6 relative bg-dark-bg overflow-hidden border-b border-white/5"
    >
      {/* Background visual guides */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header content section */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-4">
            <HelpIcon className="w-3.5 h-3.5" />
            <span>Answers to core design specifics</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-white mb-4 uppercase leading-none">
            Technical FAQs <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-glow-purple">
              CORE CONSENSUS MECHANICS.
            </span>
          </h2>
          
          <p className="text-sm text-white/40 leading-relaxed mb-8">
            Read through implementation briefs detailing memory sandboxing, SQLite cross-active writes, and direct compilation hooks.
          </p>

          {/* Category Filters Pill Belt */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                id={`faq-cat-btn-${cat.toLowerCase()}`}
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  // Auto open first filtered faq
                  const found = FAQS.find(item => cat === "All" || item.category === cat);
                  if (found) setOpenId(found.id);
                }}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest border transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-white text-black border-white"
                    : "bg-white/5 text-white/40 border-white/10 hover:border-white/20 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Accordion Stack */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                id={`faq-item-${faq.id}`}
                key={faq.id}
                className={`rounded-[1.5rem] border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-white/10 border-white/20 shadow-[0_4px_25px_rgba(255,255,255,0.05)]"
                    : "bg-white/5 border-white/10 hover:border-white/20"
                }`}
              >
                {/* Trigger Header Column */}
                <button
                  id={`faq-trigger-${faq.id}`}
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 flex items-center justify-between text-left gap-4"
                >
                  <div className="flex flex-col gap-1.5 text-left">
                    <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">
                      {faq.category}
                    </span>
                    <span className="text-lg font-bold text-white font-sans group-hover:text-purple-300 transition-colors tracking-tight">
                      {faq.question}
                    </span>
                  </div>
                  
                  {/* Rotating chevron icon */}
                  <div className={`w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-90 border-white/20 text-white" : "text-zinc-500"
                  }`}>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </button>

                {/* Animated content expansion */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-white/5 text-left">
                        <p className="text-sm text-white/40 leading-relaxed font-sans">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Dynamic bottom help trigger */}
        <div className="mt-12 p-6 rounded-2xl border border-white/10 bg-white/5 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <span className="text-sm font-bold text-white block">
              Still have advanced engineering queries?
            </span>
            <span className="text-xs text-white/40">
              Read through our comprehensive specifications briefs, code repositories, or chat directly in our developer forums.
            </span>
          </div>
          <a
            id="faq-btn-docs"
            href="#hero"
            className="px-5 py-3 bg-white/10 hover:bg-white/15 text-white border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-1.5 shrink-0 shadow-inner"
          >
            <FileText className="w-4 h-4 text-purple-400" />
            <span>Read Edge Whitepaper</span>
          </a>
        </div>

      </div>
    </section>
  );
}
