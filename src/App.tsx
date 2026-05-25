/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-dark-bg text-zinc-100 overflow-x-hidden selection:bg-purple-500/30 selection:text-white">
      {/* Dynamic Cursor Trace */}
      <CustomCursor />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Storytelling Canvas */}
      <main>
        <Hero />
        <Features />
        <Pricing />
        <Testimonials />
        <FAQ />
      </main>

      {/* Visual Infrastructure Footer */}
      <Footer />
    </div>
  );
}
