import { useEffect, useState } from "react";
import { motion, useSpring } from "motion/react";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Smooth springs for tracking the cursor with elegant drift
  const cursorX = useSpring(0, { damping: 40, stiffness: 250, mass: 0.5 });
  const cursorY = useSpring(0, { damping: 40, stiffness: 250, mass: 0.5 });
  
  const outerX = useSpring(0, { damping: 25, stiffness: 120, mass: 0.8 });
  const outerY = useSpring(0, { damping: 25, stiffness: 120, mass: 0.8 });

  useEffect(() => {
    setMounted(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      outerX.set(e.clientX);
      outerY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cursorX, cursorY, outerX, outerY, isVisible]);

  if (!mounted) return null;

  return (
    <>
      {/* Glow dot trailing behind */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-indigo-400 rounded-full pointer-events-none z-50 mix-blend-screen hidden md:block"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 0.8 : 0,
        }}
        transition={{ type: "tween", ease: "backOut" }}
      />

      {/* Outer ambient blur halo */}
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 border border-purple-500/30 rounded-full pointer-events-none z-50 hidden md:block"
        style={{
          x: outerX,
          y: outerY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 0.3 : 0,
          scale: isVisible ? 1 : 0.5,
          boxShadow: "0 0 15px rgba(139, 92, 246, 0.2), inset 0 0 5px rgba(139, 92, 246, 0.2)"
        }}
      />
    </>
  );
}
