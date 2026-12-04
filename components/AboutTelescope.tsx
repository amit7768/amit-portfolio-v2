"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";
import { funFacts } from "@/lib/data";

/* About hero (2D): the telescope slides in from the left, Amit from the right.
   Then a star chart draws in where the telescope points (grid arcs, a main
   constellation, a small one, a finder reticle on the target star) and the
   fun facts appear across the sky. */

const ease = [0.16, 1, 0.3, 1] as const;
const INK = "#111827";
const COBALT = "var(--color-cobalt)";

const LINES = funFacts.flatMap((g) => g.lines).map((l) => l.replace(/\*/g, ""));

/* fact positions, % of the scene (desktop). Sky only: top band + left side. */
const SPOTS: [number, number][] = [
  [41, 14], [60, 17.5], [80, 13],
  [47, 28], [66, 31], [84.5, 26.5],
  [4, 56], [21.5, 62], [6, 71], [23.5, 78.5], [3.5, 86.5],
];

/* star chart, own viewBox 0 0 560 380 */
type Star = { x: number; y: number; r: number };
const MAIN: Star[] = [
  { x: 520, y: 338, r: 4 },
  { x: 440, y: 282, r: 6 },
  { x: 352, y: 300, r: 4.5 },
  { x: 300, y: 222, r: 8 }, // target
  { x: 206, y: 250, r: 5 },
  { x: 132, y: 190, r: 6.5 },
  { x: 58, y: 216, r: 4 },
  { x: 150, y: 96, r: 7 },
  { x: 250, y: 120, r: 5 },
  { x: 334, y: 58, r: 6 },
  { x: 432, y: 96, r: 4.5 },
  { x: 474, y: 176, r: 5.5 },
];
const TARGET = 3;
const MAIN_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [7, 8], [8, 3],
  [8, 9], [9, 10], [10, 11], [11, 1],
];
const SMALL: Star[] = [
  { x: 26, y: 318, r: 3.2 },
  { x: 74, y: 292, r: 4 },
  { x: 112, y: 334, r: 3.4 },
  { x: 64, y: 362, r: 2.8 },
];
const SMALL_EDGES: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 0]];
/* satellites drifting across the chart: start, end (chart units), seconds, delay, size, tilt */
const SATS = [
  { from: [-40, 168], to: [600, 58], dur: 34, delay: 0.8, s: 1.6, rot: -12 },
  { from: [600, 30], to: [-40, 130], dur: 44, delay: 2.5, s: 1.2, rot: 9 },
  { from: [-40, 350], to: [600, 270], dur: 30, delay: 6, s: 1.3, rot: -7 },
  { from: [400, -30], to: [540, 410], dur: 40, delay: 1.5, s: 1.1, rot: 72 },
  { from: [600, 220], to: [-40, 320], dur: 52, delay: 12, s: 1, rot: 9 },
];
const ARCS = ["M-30 300Q260 110 600 250", "M90 -20Q230 190 150 400", "M-20 120Q300 20 590 70"];

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* four-point pencil star */
const spark = (x: number, y: number, r: number) =>
  `M${x} ${y - r}Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y}Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r}Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y}Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r}Z`;

const T0 = 0.35; // sky starts while the drawing is still landing

export function AboutTelescope() {
  const reduce = useReducedMotion();

  const dust = useMemo(() => {
    const r = rng(19);
    return Array.from({ length: 46 }, () => ({ x: r() * 1600, y: r() * 560, s: 0.8 + r() * 1.6, d: 3 + r() * 4, o: r() * 3 }));
  }, []);
  const specks = useMemo(() => {
    const r = rng(7);
    return Array.from({ length: 60 }, () => ({ x: r() * 560, y: r() * 380, s: 0.6 + r() * 1.2, o: 0.2 + r() * 0.4 }));
  }, []);

  const pop = (i: number, base = T0 + 0.1) =>
    reduce ? { duration: 0 } : { duration: 0.45, ease, delay: base + i * 0.05 };
  const draw = (i: number, base = T0 + 0.25) =>
    reduce ? { duration: 0 } : { duration: 0.3, ease: "easeInOut" as const, delay: base + i * 0.06 };
  const T = MAIN[TARGET];

  return (
    <section aria-label="Amit looking through a telescope, with a few things about him" className="relative pt-16 md:pt-0">
      <div className="relative mx-auto aspect-square w-full max-w-[1600px] overflow-hidden sm:aspect-[4/3] md:aspect-video">
        {/* faint sky dust */}
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden>
          {dust.map((d, i) => (
            <motion.circle
              key={i}
              cx={d.x}
              cy={d.y}
              r={d.s}
              fill={INK}
              initial={{ opacity: 0 }}
              animate={reduce ? { opacity: 0.2 } : { opacity: [0, 0.28, 0.08, 0.28] }}
              transition={reduce ? { duration: 0 } : { duration: d.d, delay: T0 + d.o * 0.2, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
            />
          ))}
        </svg>

        {/* star chart where the telescope points */}
        <svg
          viewBox="0 0 560 380"
          className="absolute left-[4%] top-[7%] w-[52%] sm:top-[5%] sm:w-[42%] md:left-[3%] md:top-[12%] md:w-[35%]"
          aria-hidden
        >
          {/* coordinate arcs */}
          {ARCS.map((d, i) => (
            <motion.path
              key={d}
              d={d}
              fill="none"
              stroke={INK}
              strokeOpacity={0.13}
              strokeWidth={1}
              strokeDasharray="3 6"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={reduce ? { duration: 0 } : { duration: 0.7, ease: "easeOut", delay: T0 + i * 0.08 }}
            />
          ))}

          {/* tiny background stars */}
          {specks.map((s, i) => (
            <motion.circle
              key={i}
              cx={s.x}
              cy={s.y}
              r={s.s}
              fill={INK}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: s.o }}
              transition={reduce ? { duration: 0 } : { duration: 0.4, delay: T0 + (i % 12) * 0.03 }}
            />
          ))}

          {/* lines */}
          {MAIN_EDGES.map(([a, b], i) => (
            <motion.line
              key={`m${i}`}
              x1={MAIN[a].x}
              y1={MAIN[a].y}
              x2={MAIN[b].x}
              y2={MAIN[b].y}
              stroke={INK}
              strokeOpacity={0.38}
              strokeWidth={1.5}
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={draw(i)}
            />
          ))}
          {SMALL_EDGES.map(([a, b], i) => (
            <motion.line
              key={`s${i}`}
              x1={SMALL[a].x}
              y1={SMALL[a].y}
              x2={SMALL[b].x}
              y2={SMALL[b].y}
              stroke={INK}
              strokeOpacity={0.28}
              strokeWidth={1.1}
              strokeDasharray="2 4"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={draw(i, T0 + 0.5)}
            />
          ))}

          {/* stars */}
          {[...MAIN, ...SMALL].map((s, i) => (
            <motion.g
              key={i}
              style={{ transformOrigin: `${s.x}px ${s.y}px`, transformBox: "view-box" }}
              initial={reduce ? false : { scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={pop(i)}
            >
              {s.r >= 6 && <circle cx={s.x} cy={s.y} r={s.r * 1.9} fill="none" stroke={i === TARGET ? COBALT : INK} strokeOpacity={0.22} />}
              <path d={spark(s.x, s.y, s.r * 2.2)} fill={i === TARGET ? COBALT : INK} />
            </motion.g>
          ))}

          {/* finder reticle on the target star */}
          <motion.g
            style={{ transformOrigin: `${T.x}px ${T.y}px`, transformBox: "view-box" }}
            initial={reduce ? false : { scale: 1.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={reduce ? { duration: 0 } : { duration: 0.6, ease, delay: T0 + 0.9 }}
          >
            <circle cx={T.x} cy={T.y} r={34} fill="none" stroke={COBALT} strokeOpacity={0.7} strokeWidth={1.2} />
            {[0, 90, 180, 270].map((a) => {
              const c = Math.cos((a * Math.PI) / 180);
              const s = Math.sin((a * Math.PI) / 180);
              return (
                <line key={a} x1={T.x + c * 26} y1={T.y + s * 26} x2={T.x + c * 46} y2={T.y + s * 46} stroke={COBALT} strokeOpacity={0.7} strokeWidth={1.2} />
              );
            })}
            <motion.circle
              cx={T.x}
              cy={T.y}
              r={58}
              fill="none"
              stroke={INK}
              strokeOpacity={0.22}
              strokeDasharray="4 7"
              style={{ transformOrigin: `${T.x}px ${T.y}px`, transformBox: "view-box" }}
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            />
          </motion.g>

          {/* moving objects: a shooting star now and then, and a few slow satellites */}
          {!reduce && (
            <>
              <motion.g
                initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{ x: [0, -380], y: [0, 190], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.2, ease: "easeIn", times: [0, 0.15, 0.7, 1], repeat: Infinity, repeatDelay: 4.5, delay: T0 + 1.4 }}
              >
                <path d="M541.6 22.1L650 -34L538.4 15.9Z" fill={INK} fillOpacity={0.45} />
                <circle cx={540} cy={19} r={3.4} fill={INK} />
              </motion.g>
              {SATS.map((st, i) => (
                <motion.g
                  key={i}
                  initial={{ x: st.from[0], y: st.from[1], opacity: 0 }}
                  animate={{ x: [st.from[0], st.to[0]], y: [st.from[1], st.to[1]], opacity: [0, 1, 1, 0] }}
                  transition={{ duration: st.dur, ease: "linear", times: [0, 0.06, 0.94, 1], repeat: Infinity, delay: T0 + st.delay }}
                >
                  <g transform={`rotate(${st.rot}) scale(${st.s})`}>
                    <rect x={-9} y={-1.6} width={6} height={3.2} fill={INK} fillOpacity={0.55} />
                    <rect x={3} y={-1.6} width={6} height={3.2} fill={INK} fillOpacity={0.55} />
                    <rect x={-2.2} y={-2.2} width={4.4} height={4.4} rx={0.8} fill={INK} />
                  </g>
                  <motion.circle
                    r={1.3 * st.s}
                    fill={COBALT}
                    animate={{ opacity: [1, 0.1, 1] }}
                    transition={{ duration: 1.4 + i * 0.3, repeat: Infinity }}
                  />
                </motion.g>
              ))}
            </>
          )}
        </svg>

        {/* the drawing: telescope from the left, Amit from the right */}
        <div className="absolute bottom-0 left-0 aspect-[2000/1116] w-full md:left-[34%] md:w-[66%]">
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { x: "-40%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease }}
          >
            <Image src="/img/about-telescope.webp" alt="" fill priority sizes="(min-width: 768px) 66vw, 100vw" className="select-none object-contain" draggable={false} />
          </motion.div>
          {/* Amit is shifted so his eye sits at the main eyepiece with a small gap (image px: -10, +230) */}
          <div className="absolute inset-0" style={{ translate: "-0.5% 20.6%" }}>
            <motion.div
              className="absolute inset-0"
              initial={reduce ? false : { x: "30%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease, delay: 0.05 }}
            >
              <Image
                src="/img/about-me.webp"
                alt="Pencil drawing of Amit looking up at the sky beside a telescope"
                fill
                priority
                sizes="(min-width: 768px) 66vw, 100vw"
                className="select-none object-contain"
                draggable={false}
              />
            </motion.div>
          </div>
        </div>

        {/* facts across the sky (desktop) */}
        <ul className="absolute inset-0 hidden md:block">
          {LINES.map((l, i) => (
            <motion.li
              key={l}
              className="absolute flex max-w-[17%] gap-2 font-display text-[clamp(0.88rem,1.08vw,1.1rem)] font-medium leading-snug tracking-[-0.01em] text-ink/60"
              style={{ left: `${SPOTS[i]?.[0]}%`, top: `${SPOTS[i]?.[1]}%` }}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: T0 + 0.45 + i * 0.04 }}
            >
              <svg viewBox="-6 -6 12 12" className="mt-[0.4em] size-[0.7em] shrink-0" aria-hidden>
                <path d={spark(0, 0, 5.5)} fill={INK} fillOpacity={0.45} />
              </svg>
              <motion.span
                className="block"
                animate={reduce ? undefined : { y: [0, -4, 0] }}
                transition={{ duration: 5 + (i % 4) * 1.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
              >
                {l}
              </motion.span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* facts as a list (phones) */}
      <ul className="space-y-2.5 px-5 pb-6 pt-6 md:hidden">
        {LINES.map((l) => (
          <li key={l} className="flex gap-2.5 font-display text-[17px] font-medium leading-snug text-ink/70">
            <svg viewBox="-6 -6 12 12" className="mt-[0.45em] size-[0.65em] shrink-0" aria-hidden>
              <path d={spark(0, 0, 5.5)} fill={INK} fillOpacity={0.45} />
            </svg>
            {l}
          </li>
        ))}
      </ul>
    </section>
  );
}
