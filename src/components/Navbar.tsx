import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Cpu, Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Progressive scroll bar tracker
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQ", href: "#faq" }
  ];

  return (
    <motion.header
      id="aether-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? "border-b border-white/8 bg-black/80 backdrop-blur-md py-3" 
          : "border-b border-transparent bg-transparent py-5"
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Scroll indicator bar */}
      <motion.div 
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 via-sky-400 to-indigo-500 origin-left"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a id="nav-logo" href="#" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center border border-white/20 shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-transform duration-300 group-hover:scale-105">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-bold text-lg tracking-wider text-white flex items-center gap-1.5">
              AETHER
              <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                v1.4
              </span>
            </span>
            <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
              Edge Protocol
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <a
              id={`nav-link-${item.name.toLowerCase()}`}
              key={item.name}
              href={item.href}
              className="font-sans text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors relative group py-2"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-violet-500 to-sky-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-6">
          <a
            id="nav-btn-signin"
            href="#pricing"
            className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors px-3 py-1.5"
          >
            Sign In
          </a>
          <a
            id="nav-btn-deploy"
            href="#hero"
            className="relative overflow-hidden group rounded-full bg-white px-5 py-2.5 text-xs font-black text-black transition-all duration-300 hover:bg-white/90 uppercase tracking-widest flex items-center gap-1.5 shadow-[0_4px_20px_rgba(255,255,255,0.15)]"
          >
            <span>Deploy Console</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-black" />
            {/* Subtle light streak */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          id="nav-mobile-hamburger"
          className="md:hidden text-zinc-400 hover:text-white transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <motion.div
          id="nav-mobile-menu"
          className="md:hidden fixed top-[69px] left-0 right-0 bottom-0 bg-black/95 backdrop-blur-xl z-30 px-6 py-8 flex flex-col gap-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          <div className="flex flex-col gap-4">
            {menuItems.map((item) => (
              <a
                id={`nav-mobile-link-${item.name.toLowerCase()}`}
                key={item.name}
                href={item.href}
                className="text-lg font-medium text-zinc-300 hover:text-white border-b border-white/5 pb-2 py-1"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3 mt-auto">
            <a
              id="nav-mobile-signin"
              href="#pricing"
              className="w-full text-center py-3 rounded-lg border border-white/10 text-zinc-300 text-sm font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sign In
            </a>
            <a
              id="nav-mobile-deploy"
              href="#hero"
              className="w-full text-center py-3 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Deploy Console
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
