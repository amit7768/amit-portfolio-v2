"use client";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

/* Brand mark: an "A" peak with a cobalt dot inside.
   The dot is an iris (the eye-tracking hero), a star over a summit
   (astronomy) and a data node (AI) at the same time.
   Like the hero eyes, the dot glances toward the cursor.
   Hover (parent `group`): tile turns cobalt, dot turns paper. */

const DOT = { x: 20, y: 23.4, r: 3.1 };
const LOOK_X = 1.6; // viewBox units
const LOOK_Y = 1.0;

export function Logo({ className = "size-10" }: { className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const x = useSpring(tx, { stiffness: 160, damping: 18, mass: 0.4 });
  const y = useSpring(ty, { stiffness: 160, damping: 18, mass: 0.4 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const b = el.getBoundingClientRect();
      const dx = e.clientX - (b.left + b.width / 2);
      const dy = e.clientY - (b.top + b.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 220);
      tx.set((dx / d) * LOOK_X * k);
      ty.set((dy / d) * LOOK_Y * k);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, tx, ty]);

  return (
    <svg ref={ref} viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="12" className="fill-ink transition-colors duration-300 group-hover:fill-cobalt" />
      <motion.path
        d="M10.5 29.5 L20 10.5 L29.5 29.5"
        fill="none"
        stroke="var(--color-paper)"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease, delay: 0.15 }}
      />
      <motion.g style={{ x, y }}>
        <motion.circle
          cx={DOT.x}
          cy={DOT.y}
          r={DOT.r}
          className="fill-cobalt transition-colors duration-300 group-hover:fill-paper"
          initial={reduce ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 480, damping: 14, delay: 0.75 }}
          style={{ transformOrigin: `${DOT.x}px ${DOT.y}px` }}
        />
      </motion.g>
    </svg>
  );
}
