"use client";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { projects, type Project } from "@/lib/data";
import { ProjectCover } from "./ProjectCover";
import { WorkCard } from "./WorkCard";
import { Arrow } from "./Icons";

const filters = ["All", "AI / ML", "Automation", "Web design", "E-commerce"] as const;

export function PortfolioList() {
  const params = useSearchParams();
  const [f, setF] = useState<(typeof filters)[number]>("All");
  useEffect(() => {
    if (params.get("f") === "ai") setF("AI / ML");
  }, [params]);
  const list = projects.filter((p) => f === "All" || p.category === f);

  const [hover, setHover] = useState<Project | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22 });
  const sy = useSpring(y, { stiffness: 180, damping: 22 });

  return (
    <div>
      <div className="mb-12 flex flex-wrap gap-2">
        {filters.map((k) => {
          const n = k === "All" ? projects.length : projects.filter((p) => p.category === k).length;
          return (
            <button
              key={k}
              onClick={() => setF(k)}
              className={`relative h-11 rounded-full px-5 text-[14px] font-medium transition-colors ${f === k ? "text-paper" : "text-ink/70 hover:text-ink"}`}
            >
              {f === k && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <span className="relative">
                {k} <sup className="ml-0.5 text-[10px] opacity-60">{n}</sup>
              </span>
            </button>
          );
        })}
      </div>

      {/* Desktop: Adham-style rows with a floating preview */}
      <ul
        className="hidden border-t border-ink/10 md:block"
        onPointerMove={(e) => {
          x.set(e.clientX);
          y.set(e.clientY);
        }}
        onPointerLeave={() => setHover(null)}
      >
        <AnimatePresence initial={false}>
          {list.map((p, i) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="border-b border-ink/10"
              onPointerEnter={() => setHover(p)}
            >
              <Link href={`/portfolio/${p.slug}`} className="group grid grid-cols-[60px_1fr_200px_80px_48px] items-center gap-6 py-9" data-cursor="hover">
                <span className="font-display text-[15px] tabular-nums text-ink/40">0{i + 1}</span>
                <span className="font-display text-[clamp(1.5rem,2.6vw,2.4rem)] font-semibold leading-tight tracking-tight transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 group-hover:text-cobalt">
                  {p.title}
                </span>
                <span className="text-[15px] text-ink/55">{p.category}</span>
                <span className="text-[15px] tabular-nums text-ink/55">{p.year}</span>
                <span className="grid size-12 place-items-center rounded-full border border-ink/15 transition-colors duration-300 group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-paper">
                  <Arrow />
                </span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-30 hidden aspect-[4/3] w-[380px] overflow-hidden rounded-3xl shadow-[0_40px_80px_-30px_rgba(17,24,39,0.45)] md:block"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.6, rotate: hover ? -3 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {hover && <ProjectCover kind={hover.cover} />}
      </motion.div>

      {/* Mobile: cards */}
      <div className="grid gap-14 md:hidden">
        {list.map((p, i) => (
          <WorkCard key={p.slug} p={p} i={i} />
        ))}
      </div>
    </div>
  );
}
