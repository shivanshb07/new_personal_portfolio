"use client";

import { motion, useMotionTemplate, useSpring } from "framer-motion";
import { useEffect } from "react";

/** Dot grid, two drifting silver glows, and a light that follows the cursor. */
export function Background() {
  const x = useSpring(900, { stiffness: 120, damping: 25 });
  const y = useSpring(160, { stiffness: 120, damping: 25 });
  const light = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, var(--glow), transparent 60%)`;

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="dots absolute inset-0" />
      <motion.div className="absolute inset-0" style={{ background: light }} />
    </div>
  );
}
