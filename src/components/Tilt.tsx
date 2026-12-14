"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent } from "react";

const spring = { stiffness: 150, damping: 18 };
const MAX_DEGREES = 9;

/** Leans its content toward the mouse. Touch and reduced-motion visitors see it still. */
export function Tilt({ className, children }: { className?: string; children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  function lean(e: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - box.left) / box.width - 0.5) * 2 * MAX_DEGREES);
    rotateX.set(((e.clientY - box.top) / box.height - 0.5) * -2 * MAX_DEGREES);
  }

  function rest() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <div onPointerMove={lean} onPointerLeave={rest} className={className}>
      <motion.div className="relative size-full" style={{ rotateX, rotateY, transformPerspective: 800 }}>
        {children}
      </motion.div>
    </div>
  );
}
