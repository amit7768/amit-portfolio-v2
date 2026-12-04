"use client";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const OfficeScene = dynamic(() => import("./OfficeScene"), { ssr: false });

/* Loads the 3D office only on the client and pauses it when off screen. */
export function OfficeHi({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} role="img" aria-label="Two cartoon characters at their office desks waving hi to each other">
      <OfficeScene active={active || !!reduce} still={!!reduce} />
    </div>
  );
}
