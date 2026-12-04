"use client";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Stat } from "@/lib/data";

export function CountUp({ stat, className }: { stat: Stat; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? stat.value : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, stat.value, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, reduce, stat.value]);
  return (
    <span ref={ref} className={className}>
      {stat.text ?? (
        <>
          {stat.prefix}
          {v.toFixed(stat.decimals ?? 0)}
          {stat.suffix}
        </>
      )}
    </span>
  );
}
