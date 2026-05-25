import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Terminal, Sparkles, Check, Play, Cpu, Zap, Database } from "lucide-react";
import { PARTNERS } from "../data";

export default function Hero() {
  const [activeTab, setActiveTab] = useState<"config" | "routing" | "sync">("config");
  const [volume, setVolume] = useState<number>(65); // 0 to 100 percentage slider

  // Real-time calculation based on the user-controlled interactive slider
  const calcEdgeLatencies = (vol: number) => {
    const raw = 0.82 + (vol / 200);
    return raw.toFixed(2);
  };
  const calcActiveNodes = (vol: number) => {
    return Math.round(18 + vol * 3.2);
  };
  const calcCostMonthly = (vol: number) => {
    if (vol === 0) return "0.00";
    return ((vol * 0.45) + 4.99).toFixed(2);
  };

  const codeSnippets = {
    config: `// aether.config.ts
import { defineRuntime } from "@aether/core";

export default defineRuntime({
  isolate: "wasm-high-mem",
  edgeRegion: "global-anycast",
  stateDb: {
    syncMode: "active-active",
    localCache: "lru-10mb"
  },
  aiRouter: {
    defaultModel: "gemini-2.5-flash",
    fallbackOnError: true
  }
});`,
    routing: `// route.ts - AI-Powered routing at the edge
import { getAiRouter } from "@aether/ai";

export async function POST(req: Request) {
  const router = getAiRouter();
  const { prompt } = await req.json();

  const response = await router.execute({
    prompt,
    temperature: 0.2,
    optimizeTokens: "quality-first"
  });

  return Response.json({ success: true, response });
}`,
    sync: `// sync.ts - Conflict-free SQLite replica
import { getQueryReplica } from "@aether/db";

export async function GET() {
  const replica = await getQueryReplica("users-db");

  const records = await replica.execute(
    "SELECT name, status FROM users WHERE active = 1"
  );

  return Response.json({ records });
}`
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden flex flex-col justify-center items-center bg-dark-bg bg-grid-lines"
    >
      {/* Absolute Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] animate-slow-pulse pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[350px] h-[350px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Content Container */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Hand: Descriptive Text and Callouts */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6 text-left">
          
          {/* Pulsing Tag Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel text-[10px] text-indigo-400 font-bold uppercase tracking-[0.2em]"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span>AETHER CONSENSUS CORE COMPILER</span>
          </motion.div>

          {/* Core Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-[84px] leading-[0.9] font-black tracking-tighter mb-6 font-sans uppercase break-words"
          >
            LIMITLESS <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-glow-purple">
              VELOCITY.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-white/40 max-w-md leading-relaxed mb-4"
          >
            The ultra-modern development engine for teams who build the future. High-performance infrastructure with native AI integration.
          </motion.p>

          {/* Call-to-actions buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2"
          >
            <a
              id="hero-cta-deploy"
              href="#pricing"
              className="px-8 py-4 rounded-full bg-white text-black font-black text-xs uppercase tracking-widest transition-all duration-300 hover:bg-white/90 hover:shadow-[0_4px_30px_rgba(255,255,255,0.25)] flex items-center justify-center gap-2"
            >
              <span>Deploy to Edge</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <div className="px-6 py-3.5 bg-white/5 border border-white/10 rounded-xl flex items-center gap-3 shadow-inner">
              <code className="text-indigo-400 text-xs font-mono">npx aether-init</code>
            </div>
          </motion.div>

          {/* Mini-specifications metrics grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 gap-6 pt-6 border-t border-white/5 w-full max-w-lg"
          >
            <div>
              <div className="text-2xl font-bold text-white font-mono">0.8ms</div>
              <div className="text-xs text-zinc-500 font-medium">Isolate Boot</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white font-mono">180+</div>
              <div className="text-xs text-zinc-500 font-medium font-sans">Edge PoPs</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white font-mono">99.999%</div>
              <div className="text-xs text-zinc-500 font-medium">Uptime Guarantee</div>
            </div>
          </motion.div>
        </div>

        {/* Right Hand: Interactive Code Panel + Live Volumetric Slider Dashboard */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-6 flex flex-col gap-6"
        >
          {/* Interactive Live Metrics Dashboard */}
          <div className="glass-panel rounded-2xl p-6 border border-white/8 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            {/* Glossy header gloss line */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
            
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">Active Live Engine Sandbox</span>
              </div>
              <span className="text-xs font-mono bg-zinc-900 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded">
                SIMULATION V3
              </span>
            </div>

            {/* Interactive Volumetric Controller Sliders */}
            <div className="mb-6 bg-zinc-950 p-4 rounded-xl border border-white/5">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-zinc-400 font-sans font-medium flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5 text-purple-400" />
                  Volumetric Live Query Payload Rate
                </span>
                <span className="text-xs font-mono text-zinc-200 font-bold bg-purple-500/10 px-2 py-0.5 rounded text-purple-300">
                  {volume}%
                </span>
              </div>
              <input 
                id="hero-vol-slider"
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => setVolume(parseInt(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-500 transition-colors focus:outline-none"
              />
              <div className="flex justify-between text-[10px] text-zinc-600 font-mono mt-1">
                <span>10k / min</span>
                <span>Balanced Core Load</span>
                <span>2.5M / min</span>
              </div>
            </div>

            {/* Simulated Live Outputs based on state change (REAL FUNCTIONAL LOGIC) */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-zinc-950 p-3.5 rounded-lg border border-white/5 flex flex-col items-center text-center">
                <Zap className="w-4 h-4 text-amber-400 mb-1" />
                <span className="text-[10px] text-zinc-500 font-sans font-medium mb-1">Compute Latency</span>
                <span className="text-sm font-bold text-white font-mono">{calcEdgeLatencies(volume)}ms</span>
              </div>
              <div className="bg-zinc-950 p-3.5 rounded-lg border border-white/5 flex flex-col items-center text-center">
                <Database className="w-4 h-4 text-cyan-400 mb-1" />
                <span className="text-[10px] text-zinc-500 font-sans font-medium mb-1">Sync Repls</span>
                <span className="text-sm font-bold text-white font-mono">{calcActiveNodes(volume)} nodes</span>
              </div>
              <div className="bg-zinc-950 p-3.5 rounded-lg border border-white/5 flex flex-col items-center text-center">
                <span className="text-[10px] text-zinc-500 font-sans font-medium mb-3">Est. Platform Cost</span>
                <span className="text-sm font-bold text-emerald-400 font-mono">${calcCostMonthly(volume)}/mo</span>
              </div>
            </div>

            {/* Interactive Code Editor Tabs */}
            <div className="bg-zinc-950 rounded-xl border border-white/5 overflow-hidden">
              {/* Tab headers */}
              <div className="flex border-b border-white/5 bg-zinc-900/40 px-3">
                {(["config", "routing", "sync"] as const).map((tab) => (
                  <button
                    id={`hero-tab-${tab}`}
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-2.5 text-[10px] sm:text-xs font-mono font-medium border-b-2 transition-all relative ${
                      activeTab === tab
                        ? "text-white border-purple-500"
                        : "text-zinc-500 border-transparent hover:text-zinc-300"
                    }`}
                  >
                    {tab === "config" && "aether.config.ts"}
                    {tab === "routing" && "api/route.ts"}
                    {tab === "sync" && "db/sync.ts"}
                  </button>
                ))}
              </div>

              {/* Code Snippet Window */}
              <div className="p-4 overflow-x-auto text-left max-h-[170px] min-h-[170px] flex items-start">
                <pre className="text-[11px] sm:text-xs font-mono text-zinc-300 leading-normal w-full whitespace-pre-wrap select-all">
                  <code>{codeSnippets[activeTab]}</code>
                </pre>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Trust Ticker Logo belt */}
      <div className="border-t border-b border-white/5 bg-black/40 py-8 absolute bottom-0 left-0 right-0 w-full overflow-hidden mask-gradient pointer-events-none">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-[10px] font-mono tracking-widest text-zinc-500 mb-4 uppercase">
            Providing distributed sandboxed nodes to industry teams
          </p>
          <div className="flex justify-center flex-wrap items-center gap-x-12 gap-y-4 opacity-50">
            {PARTNERS.map((partner) => (
              <div 
                key={partner.name} 
                className="flex items-center gap-1.5 text-sm font-sans font-semibold text-zinc-400"
              >
                <div className="w-2.5 h-2.5 rounded bg-zinc-600" />
                <span>{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
