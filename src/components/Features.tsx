import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import * as Lucide from "lucide-react";
import { FEATURES } from "../data";
import { FeatureItem } from "../types";

// Safe dynamic icon resolver
const FeatureIcon = ({ name, className }: { name: string; className: string }) => {
  const Icon = (Lucide as any)[name];
  if (!Icon) return <Lucide.HelpCircle className={className} />;
  return <Icon className={className} />;
};

// Interactive 3D tilt card component with dynamic mouse coordinates glow
const FeatureCard = ({ item }: { item: FeatureItem; key?: string }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Relative click coordinates
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x: Math.round(x), y: Math.round(y) });

    // Calculate mouse percentage offset from center for 3D tilting
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Limit rotation to max 8 degrees for clean, subtle luxury feel
    const rotateX = -((y - centerY) / centerY) * 8;
    const rotateY = ((x - centerX) / centerX) * 8;
    
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative group rounded-3xl border border-white/10 bg-white/5 p-6 overflow-hidden perspective-1000 transition-all duration-300 hover:border-white/20 hover:scale-[1.01]"
      style={{
        transform: isHovered 
          ? `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` 
          : "rotateX(0deg) rotateY(0deg)",
        transition: isHovered ? "none" : "all 0.5s cubic-bezier(0.25, 1, 0.5, 1)"
      }}
    >
      {/* Absolute Follower Cursor radial spotlight glow */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, rgba(139, 92, 246, 0.12), transparent 45%)`,
          }}
        />
      )}

      {/* Grid Pattern mask inside cards for structural look */}
      <div className="absolute inset-0 bg-grid-dots opacity-20 pointer-events-none" />

      {/* Decorative metal corner trim */}
      <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none border-t border-r border-white/5 group-hover:border-indigo-400/20 transition-colors" />

      {/* Icon Capsule and Badges */}
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="w-11 h-11 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center shadow-inner group-hover:border-indigo-400/30 transition-all group-hover:text-indigo-300">
          <FeatureIcon name={item.iconName} className="w-5.5 h-5.5 text-zinc-400 group-hover:text-indigo-400 transition-colors" />
        </div>
        
        {item.badge && (
          <span className="text-[10px] font-mono tracking-wide font-medium text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-1 rounded-full uppercase">
            {item.badge}
          </span>
        )}
      </div>

      {/* Titles and Descriptions */}
      <div className="mb-6 relative z-10 text-left">
        <span className="text-xs font-bold text-purple-400 uppercase tracking-widest block mb-2">
          {item.tag || "Module API"}
        </span>
        <h3 className="text-2xl font-bold text-white mb-2 font-sans group-hover:text-indigo-100 transition-colors tracking-tight">
          {item.title}
        </h3>
        <p className="text-sm text-white/40 leading-relaxed">
          {item.description}
        </p>
      </div>

      {/* Interactive numeric stats element */}
      {item.stats && (
        <div className="pt-4 border-t border-white/5 flex justify-between items-center relative z-10 mt-auto">
          <div className="text-left">
            <span className="text-2xl font-bold font-mono text-white tracking-tight">
              {item.stats}
            </span>
            <span className="block text-[10px] text-zinc-500 font-sans mt-0.5">
              {item.statsLabel}
            </span>
          </div>
          
          {/* Subtle cursor debugger stats overlay */}
          <div className="text-right font-mono text-[9px] text-zinc-600 transition-all opacity-0 group-hover:opacity-100">
            <span>OFF_X: {coords.x}px</span>
            <span className="block">OFF_Y: {coords.y}px</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default function Features() {
  return (
    <section 
      id="features" 
      className="py-32 px-6 relative bg-dark-bg overflow-hidden border-b border-white/5"
    >
      {/* Background Grids */}
      <div className="absolute inset-0 bg-grid-dots opacity-45 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header content section with descriptive highlights */}
        <div className="text-center max-w-2xl mx-auto mb-20 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-4">
            <Lucide.Cpu className="w-3.5 h-3.5" />
            <span>High Precision Infrastructure modules</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-white mb-4 uppercase leading-none">
            Consensus Grid <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-glow-blue">
              NATURAL INTEGRATION.
            </span>
          </h2>
          
          <p className="text-sm text-white/40 leading-relaxed">
            Every edge node is tuned down to the absolute kernel level. Deploy code that boots faster than the blink of an eye with instant global state replication.
          </p>
        </div>

        {/* 3D tilt cards features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat) => (
            <FeatureCard key={feat.id} item={feat} />
          ))}
        </div>
      </div>
    </section>
  );
}
