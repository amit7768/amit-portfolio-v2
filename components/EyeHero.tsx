"use client";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { services, site } from "@/lib/data";
import { ShoulderArt } from "./ShoulderArt";

/* Portrait geometry, in image pixels (viewBox 2152 × 1536).
   The base photo has the irises removed; each iris is its own
   layer, clipped to the eye opening, and moves with the cursor. */
const W = 2152;
const H = 1536;
const EYES = [
  {
    id: "L",
    cx: 946,
    cy: 621,
    clip: "M890,630 C905,610 935,600 962,602 C985,604 1005,620 1017,640 C995,646 970,646 945,645 C920,644 900,638 890,630 Z",
    src: "/img/irisL.png",
    x: 915,
    y: 590,
    size: 62,
  },
  {
    id: "R",
    cx: 1220,
    cy: 625,
    clip: "M1158,637 C1170,618 1195,606 1225,605 C1250,605 1266,620 1275,636 C1260,646 1235,650 1215,649 C1190,648 1170,644 1158,637 Z",
    src: "/img/irisR.png",
    x: 1190,
    y: 595,
    size: 60,
  },
];
const MAX_X = 14; // image px (iris can travel ~±25 inside the eye clip)
const MAX_Y = 2.6;
/* Head: the whole portrait turns slightly toward the cursor. Keep it small. */
const HEAD_X = 10; // px, screen
const HEAD_TURN = 3.5; // deg, rotateY

export function Portrait({
  className,
  fit = "auto",
  decor = false,
}: {
  className?: string;
  fit?: "auto" | "slice";
  decor?: boolean;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const reduce = useReducedMotion();
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const sx = useSpring(tx, { stiffness: 140, damping: 16, mass: 0.5 });
  const sy = useSpring(ty, { stiffness: 140, damping: 16, mass: 0.5 });
  // head follows slower and heavier than the eyes
  const hx = useMotionValue(0);
  const hs = useSpring(hx, { stiffness: 45, damping: 16, mass: 1 });
  const headX = useTransform(hs, (v) => v * HEAD_X);
  const headTurn = useTransform(hs, (v) => v * HEAD_TURN);
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia("(pointer: fine)").matches;

    const lookAt = (clientX: number, clientY: number) => {
      const svg = svgRef.current;
      if (!svg) return;
      const ctm = svg.getScreenCTM();
      if (!ctm) return;
      const pt = svg.createSVGPoint();
      pt.x = 1083; // midpoint between the eyes
      pt.y = 623;
      const p = pt.matrixTransform(ctm);
      const ex = p.x;
      const ey = p.y;
      const dx = clientX - ex;
      const dy = clientY - ey;
      const dist = Math.hypot(dx, dy) || 1;
      const kx = Math.min(1, Math.abs(dx) / 260);
      const k = Math.min(1, dist / 420);
      tx.set(Math.sign(dx) * MAX_X * kx);
      ty.set((dy / dist) * MAX_Y * k);
      hx.set(Math.max(-1, Math.min(1, dx / (window.innerWidth * 0.5))));
    };

    if (fine) {
      const onMove = (e: PointerEvent) => lookAt(e.clientX, e.clientY);
      const onLeave = () => {
        tx.set(0);
        ty.set(0);
        hx.set(0);
      };
      window.addEventListener("pointermove", onMove);
      document.documentElement.addEventListener("pointerleave", onLeave);
      return () => {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      };
    }
    // Touch devices: natural idle glances + follow taps
    const glance = () => {
      const a = Math.random() * Math.PI * 2;
      const m = Math.random() < 0.3 ? 0 : 0.5 + Math.random() * 0.5;
      tx.set(Math.cos(a) * MAX_X * m);
      ty.set(Math.sin(a) * MAX_Y * m);
      hx.set(Math.cos(a) * m * 0.6);
    };
    const id = window.setInterval(glance, 1800);
    const onTouch = (e: TouchEvent) => lookAt(e.touches[0].clientX, e.touches[0].clientY);
    window.addEventListener("touchstart", onTouch, { passive: true });
    return () => {
      window.clearInterval(id);
      window.removeEventListener("touchstart", onTouch);
    };
  }, [reduce, tx, ty, hx]);

  return (
    <motion.svg
      ref={svgRef}
      style={reduce ? undefined : { x: headX, rotateY: headTurn, transformPerspective: 1400 }}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio={desktop && fit === "auto" ? "xMidYMax meet" : "xMidYMax slice"}
      className={className}
      role="img"
      aria-label={`Portrait of ${site.name}`}
    >
      <defs>
        <linearGradient id="fx" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.2" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.8" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fy" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.0" />
          <stop offset="0.06" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.74" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="mx" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
          <rect width={W} height={H} fill="url(#fx)" />
        </mask>
        <mask id="my" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
          <rect width={W} height={H} fill="url(#fy)" />
        </mask>
        {EYES.map((e) => (
          <clipPath id={`eye-${e.id}`} key={e.id}>
            <path d={e.clip} />
          </clipPath>
        ))}
      </defs>
      <g mask="url(#mx)">
        <g mask="url(#my)">
          <image href="/img/portrait.webp" width={W} height={H} />
          {EYES.map((e) => (
            <g key={e.id} clipPath={`url(#eye-${e.id})`}>
              <motion.image href={e.src} x={e.x} y={e.y} width={e.size} height={e.size} style={{ x: sx, y: sy }} />
            </g>
          ))}
        </g>
      </g>
      {decor && desktop && <ShoulderArt />}
    </motion.svg>
  );
}

const ease = [0.16, 1, 0.3, 1] as const;

/** Big hero word. Code characters (< / >) are cobalt, like a tag. */
function Word({ text }: { text: string }) {
  return (
    <>
      {text.split(/([<>/]+)/).map((part, i) =>
        /^[<>/]+$/.test(part) ? (
          <span key={i} className="text-cobalt">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}

function Side({
  side,
  right,
  active,
  setActive,
  delay,
}: {
  side: "hiring" | "client";
  right: boolean;
  active: "hiring" | "client" | null;
  setActive: (s: "hiring" | "client" | null) => void;
  delay: number;
}) {
  const s = services[side];
  const dim = active !== null && active !== side;
  const Heading = right ? "h2" : "h1";
  return (
    <motion.div
      onPointerEnter={() => setActive(side)}
      onPointerLeave={() => setActive(null)}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: dim ? 0.28 : 1, y: 0 }}
      transition={{ duration: dim ? 0.3 : 0.9, ease, delay: active === null ? delay : 0 }}
      className={`max-w-[360px] xl:max-w-[400px] ${right ? "md:ml-auto md:text-right" : ""}`}
    >
      <Heading className="font-semibold">
        <span className="text-hero block">
          <Word text={s.hero.word} />
        </span>
        <span className="mt-3 block font-display text-[clamp(1.35rem,2vw,2rem)] font-medium leading-tight tracking-[-0.03em] text-ink/80">
          {s.hero.sub}
        </span>
      </Heading>
      <p className="mt-4 text-[17px] leading-relaxed text-ink/60 xl:text-[18px]">{s.hero.body}</p>
      <Link
        href={s.cta.href}
        className={`group mt-7 inline-flex items-center gap-2 text-[15px] font-medium ${right ? "md:flex-row-reverse" : ""}`}
      >
        <span className="link-u">{s.cta.label}</span>
        <span className="grid size-8 place-items-center rounded-full bg-ink text-paper transition-colors duration-300 group-hover:bg-cobalt">
          →
        </span>
      </Link>
    </motion.div>
  );
}

export function EyeHero() {
  const [active, setActive] = useState<"hiring" | "client" | null>(null);

  return (
    <section className="relative overflow-hidden pt-20 md:h-[100svh] md:min-h-[760px] md:pt-0">
      {/* Portrait */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease, delay: 0.05 }}
        className="relative mx-auto h-[58svh] min-h-[380px] w-full md:absolute md:inset-x-0 md:bottom-0 md:h-[94%]"
      >
        <Portrait className="size-full" decor />
      </motion.div>

      {/* Two tracks, like the two sides of one person */}
      <div className="track-w relative mx-auto grid gap-12 px-5 pb-16 pt-4 md:absolute md:inset-x-0 md:top-1/2 md:-translate-y-[50%] md:grid-cols-2 md:px-10 md:pb-0 md:pt-0">
        {/* left = web (developer), right = AI */}
        <Side side="client" right={false} active={active} setActive={setActive} delay={0.3} />
        <Side side="hiring" right active={active} setActive={setActive} delay={0.4} />
      </div>

      {/* Availability + scroll cue */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease, delay: 0.7 }}
        className="relative z-10 mx-5 mb-10 flex items-center justify-center md:absolute md:inset-x-0 md:bottom-8 md:mx-auto md:mb-0"
      >
        <div className="inline-flex items-center gap-3 rounded-full border border-ink/10 bg-paper/85 px-5 py-2.5 text-[13px] text-ink/75 shadow-[0_8px_30px_-12px_rgba(17,24,39,0.25)] backdrop-blur-md">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-cobalt opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-cobalt" />
          </span>
          {site.availability}
        </div>
      </motion.div>
    </section>
  );
}
