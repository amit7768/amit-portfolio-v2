"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { useRef, type ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light";
  className?: string;
  external?: boolean;
};

/** Pill button that is gently pulled toward the cursor. */
export function MagneticButton({ href, children, variant = "solid", className = "", external }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const styles = {
    solid: "bg-cobalt text-paper hover:bg-ink",
    outline: "border border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-paper",
    light: "bg-paper text-ink hover:bg-cobalt hover:text-paper",
  }[variant];

  const inner = (
    <span className="flex items-center gap-3">
      {children}
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
        <path d="M1 7h12m0 0L7.5 1.5M13 7l-5.5 5.5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </span>
  );

  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }} onPointerMove={onMove} onPointerLeave={reset} className="inline-block">
      {external ? (
        <a href={href} target="_blank" rel="noreferrer" data-cursor="hover" className={`group inline-flex h-14 items-center rounded-full px-7 text-[15px] font-medium transition-colors duration-300 ${styles} ${className}`}>
          {inner}
        </a>
      ) : (
        <Link href={href} data-cursor="hover" className={`group inline-flex h-14 items-center rounded-full px-7 text-[15px] font-medium transition-colors duration-300 ${styles} ${className}`}>
          {inner}
        </Link>
      )}
    </motion.div>
  );
}
