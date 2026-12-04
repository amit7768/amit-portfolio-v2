"use client";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { skillLevels, skills, timeline, type Project, type TimelineItem } from "@/lib/data";
import { Flag } from "./Flag";

const ease = [0.16, 1, 0.3, 1] as const;

/* ---------- Skill bars ---------- */
export function SkillBars() {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  return (
    <ul ref={ref} className="divide-y divide-ink/10 border-y border-ink/10">
      {skills.map((s, i) => (
        <li key={s.name} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-5 md:grid-cols-[260px_1fr_60px]">
          <div>
            <p className="font-medium">{s.name}</p>
            <p className="text-[13px] text-ink/45">{s.group}</p>
          </div>
          <div className="relative col-span-2 h-2 overflow-hidden rounded-full bg-ink/[0.06] md:col-span-1">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full bg-ink transition-colors duration-300 group-hover:bg-cobalt"
              initial={{ width: 0 }}
              animate={{ width: inView ? `${s.level}%` : 0 }}
              transition={{ duration: 1.4, ease, delay: 0.1 + i * 0.07 }}
            />
          </div>
          <p className="row-start-1 text-right font-display text-xl font-semibold tabular-nums md:col-start-3 md:row-start-auto">
            {s.level}
          </p>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Career timeline plot ---------- */
const Y0 = 2018;
const Y1 = 2027.5;
const kindLabel = { award: "Award", work: "Work", study: "Study" };

export function CareerTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [sel, setSel] = useState<number>(timeline.length - 2);
  const pos = (y: number) => ((y - Y0) / (Y1 - Y0)) * 100;
  const item: TimelineItem = timeline[sel];
  const years = Array.from({ length: 10 }, (_, i) => Y0 + i);

  return (
    <div ref={ref} className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <div className="min-w-0">
        <div className="overflow-x-auto px-4">
        <div className="relative min-w-[640px] pb-10">
          {/* year grid */}
          <div className="absolute inset-0 bottom-0">
            {years.map((y) => (
              <div key={y} className="absolute inset-y-0 border-l border-dashed border-ink/10" style={{ left: `${pos(y)}%` }}>
                <span className="absolute bottom-0 -translate-x-1/2 text-[12px] tabular-nums text-ink/40">{y}</span>
              </div>
            ))}
          </div>
          <ul className="relative space-y-3 pb-4 pt-2">
            {timeline.map((t, i) => {
              const left = pos(t.start);
              const w = Math.max(pos(t.end) - left, 2.2);
              const on = i === sel;
              return (
                <li key={t.title} className="relative h-11">
                  <motion.button
                    onMouseEnter={() => setSel(i)}
                    onFocus={() => setSel(i)}
                    onClick={() => setSel(i)}
                    aria-pressed={on}
                    className={`absolute top-0 flex h-11 items-center overflow-hidden rounded-full px-4 text-left text-[13px] font-medium transition-colors duration-300 ${
                      on ? "bg-cobalt text-paper" : t.kind === "award" ? "bg-ink text-paper" : "bg-ink/[0.07] text-ink hover:bg-ink/15"
                    }`}
                    style={{ left: `${left}%`, minWidth: 44 }}
                    initial={{ width: 0, opacity: 0 }}
                    animate={inView ? { width: `${w}%`, opacity: 1 } : {}}
                    transition={{ duration: 1.1, ease, delay: 0.1 + i * 0.08 }}
                    aria-label={t.title}
                  >
                    <span className="truncate whitespace-nowrap">{w < 14 ? "★" : t.title}</span>
                  </motion.button>
                  {w < 14 && (
                    <span
                      className={`pointer-events-none absolute top-0 flex h-11 items-center whitespace-nowrap pl-3 text-[13px] transition-colors ${on ? "text-cobalt" : "text-ink/70"}`}
                      style={{ left: `calc(${left}% + max(${w}%, 44px))` }}
                    >
                      {t.title}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        </div>
        <p className="mt-1 px-4 text-[12px] text-ink/40 md:hidden">Swipe sideways to see every year →</p>
      </div>

      <div className="relative min-h-[220px] rounded-3xl border border-ink/10 p-7">
        <AnimatePresence mode="wait">
          <motion.div key={sel} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
            <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-cobalt">
              {kindLabel[item.kind]} · {Math.floor(item.start)}
              {Math.floor(item.end) !== Math.floor(item.start) ? `–${item.end >= 2027 ? "now" : Math.floor(item.end)}` : ""}
            </p>
            <h3 className="mt-4 font-display text-2xl font-semibold leading-tight">{item.title}</h3>
            <p className="mt-1 text-ink/55">{item.org}</p>
            <p className="mt-5 leading-relaxed text-ink/75">{item.body}</p>
            {item.flag && <Flag className="mt-4">confirm dates</Flag>}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- Case study charts ---------- */
export function ProjectChart({ chart }: { chart: Project["chart"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  // a real plot image from the project, when we have one
  if (chart.image) {
    return (
      <div className="rounded-3xl border border-ink/10 p-6 md:p-10">
        <h3 className="mb-6 font-display text-xl font-semibold">{chart.title}</h3>
        <div className="mx-auto max-w-[760px] overflow-hidden rounded-2xl">
          <Image src={chart.image.src} alt={chart.image.alt} width={chart.image.w} height={chart.image.h} sizes="(min-width: 768px) 760px, 100vw" className="h-auto w-full" />
        </div>
        <p className="mt-4 text-[13px] text-ink/50">{chart.caption}</p>
      </div>
    );
  }

  if (chart.kind === "rul") {
    const N = 60;
    const truth = Array.from({ length: N }, (_, i) => Math.min(125, 200 - i * 3.3));
    const pred = truth.map((v, i) => Math.max(0, v + Math.sin(i * 0.9) * 7 + Math.cos(i * 0.37) * 5));
    const x = (i: number) => 40 + (i / (N - 1)) * 640;
    const y = (v: number) => 30 + (1 - v / 140) * 280;
    const line = (arr: number[]) => arr.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
    return (
      <div ref={ref} className="rounded-3xl border border-ink/10 p-6 md:p-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h3 className="font-display text-xl font-semibold">{chart.title}</h3>
          <div className="flex gap-5 text-[13px] text-ink/60">
            <span className="flex items-center gap-2"><span className="h-0.5 w-5 bg-ink" /> True RUL</span>
            <span className="flex items-center gap-2"><span className="h-0.5 w-5 border-t-2 border-dashed border-cobalt" /> LSTM prediction</span>
          </div>
        </div>
        <svg viewBox="0 0 700 340" className="w-full">
          <rect x="40" y={y(30)} width="640" height={y(0) - y(30)} fill="#2747F5" opacity="0.1" />
          <rect x="40" y={y(60)} width="640" height={y(30) - y(60)} fill="#2747F5" opacity="0.05" />
          <text x="676" y={y(15) + 4} textAnchor="end" fontSize="12" fill="#2747F5">Critical</text>
          <text x="676" y={y(45) + 4} textAnchor="end" fontSize="12" fill="#2747F5" fillOpacity="0.7">Warning</text>
          <text x="676" y={y(110)} textAnchor="end" fontSize="12" fill="#111827" fillOpacity="0.45">Normal</text>
          {[0, 35, 70, 105, 140].map((v) => (
            <g key={v}>
              <line x1="40" x2="680" y1={y(v)} y2={y(v)} stroke="#111827" strokeOpacity="0.07" />
              <text x="30" y={y(v) + 4} textAnchor="end" fontSize="11" fill="#111827" fillOpacity="0.4">{v}</text>
            </g>
          ))}
          <motion.path d={line(truth)} fill="none" stroke="#111827" strokeWidth="2.5" initial={{ pathLength: 0 }} animate={inView ? { pathLength: 1 } : {}} transition={{ duration: 2, ease }} />
          <motion.path d={line(pred)} fill="none" stroke="#2747F5" strokeWidth="2.5" strokeDasharray="6 6" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 1.2 }} />
          <text x="360" y="336" textAnchor="middle" fontSize="12" fill="#111827" fillOpacity="0.45">Flight cycles →</text>
        </svg>
        <p className="mt-4 flex flex-wrap items-center gap-3 text-[13px] text-ink/50">
          {chart.caption.replace("⚑ ", "")} {chart.flag && <Flag>sample plot</Flag>}
        </p>
      </div>
    );
  }

  return (
    <div ref={ref} className="rounded-3xl border border-ink/10 p-6 md:p-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-display text-xl font-semibold">{chart.title}</h3>
        <div className="flex gap-5 text-[13px] text-ink/60">
          <span className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-ink/20" /> Before</span>
          <span className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-cobalt" /> After</span>
        </div>
      </div>
      <div className="grid gap-10 md:grid-cols-2">
        {chart.bars?.map((b) => {
          const max = Math.max(b.before, b.after);
          return (
            <div key={b.label}>
              <p className="mb-4 font-medium">{b.label}</p>
              <div className="flex h-52 items-end gap-4 border-b border-ink/10">
                {(["before", "after"] as const).map((k, i) => (
                  <div key={k} className="flex flex-1 flex-col items-center justify-end gap-2">
                    <span className={`font-display text-lg font-semibold tabular-nums ${k === "after" ? "text-cobalt" : "text-ink/50"}`}>
                      {b[k]}
                      {b.unit}
                    </span>
                    <motion.div
                      className={`w-full rounded-t-xl ${k === "after" ? "bg-cobalt" : "bg-ink/15"}`}
                      initial={{ height: 0 }}
                      animate={inView ? { height: `${Math.max(4, (b[k] / max) * 160)}px` } : {}}
                      transition={{ duration: 1.2, ease, delay: 0.2 + i * 0.2 }}
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-6 flex flex-wrap items-center gap-3 text-[13px] text-ink/50">
        {chart.caption.replace("⚑ ", "")} {chart.flag && <Flag>sample data</Flag>}
      </p>
    </div>
  );
}

/* ---------- Skill levels (Adham-style vertical bars) ---------- */
const TIERS = [
  { l: "Jedi", v: 100 },
  { l: "Ninja", v: 75 },
  { l: "Geek", v: 50 },
  { l: "Newbie", v: 25 },
];

export function SkillLevels() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  return (
    <div ref={ref} className="grid grid-cols-[48px_1fr] gap-3 md:grid-cols-[72px_1fr] md:gap-6">
      {/* tier labels */}
      <div className="relative h-[340px] md:h-[440px]">
        {TIERS.map((t) => (
          <span
            key={t.l}
            className="absolute right-0 -translate-y-1/2 text-[12px] font-medium text-ink/50 md:text-[14px]"
            style={{ bottom: `${t.v}%` }}
          >
            {t.l}
          </span>
        ))}
      </div>
      {/* plot */}
      <div className="relative h-[340px] border-b border-l border-ink/15 md:h-[440px]">
        {TIERS.map((t) => (
          <div key={t.l} className="absolute inset-x-0 border-t border-dashed border-ink/10" style={{ bottom: `${t.v}%` }} />
        ))}
        <div className="absolute inset-0 flex items-end gap-2 px-2 md:gap-5 md:px-5">
          {skillLevels.map((s, i) => (
            <motion.div
              key={s.name}
              className={`group relative flex-1 overflow-hidden rounded-t-xl md:rounded-t-2xl ${i % 2 ? "bg-ink/[0.07] text-ink" : "bg-ink text-paper"}`}
              initial={{ height: 0 }}
              animate={{ height: inView ? `${s.level}%` : 0 }}
              transition={{ duration: 1.3, ease, delay: 0.1 + i * 0.1 }}
            >
              <div className="absolute inset-x-0 bottom-3 px-1 text-center md:bottom-6">
                <p className="font-display text-[17px] font-semibold leading-none tracking-tight md:text-[44px]">{s.level}%</p>
                <p className="mx-auto mt-1.5 max-w-[16ch] text-[10.5px] font-medium leading-tight opacity-80 md:mt-3 md:text-[15px]">{s.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
