"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/* Decoration behind the shoulders of the hero portrait.
   Drawn inside the Portrait <svg>, so all numbers are image pixels
   (viewBox 2152 × 1536), same as the eye paths.
   Left  = web side: a small code editor that types a storefront, line by line.
   Right = AI side: an agent workflow (message -> LLM -> reply / notify)
           with data flowing along the wires.
   A mask cut in the shape of the body hides anything that would sit
   on top of the shirt, so the art reads as "behind" the shoulders.
   If the photo changes, re-measure BODY. */

const BODY =
  "M250,1536 L296,1450 L350,1362 L448,1286 L600,1211 L748,1146 L720,560 L690,300 L760,110 L1000,30 L1300,110 L1470,330 L1450,560 L1350,1093 L1510,1168 L1684,1243 L1814,1330 L1900,1428 L1946,1536 Z";

const INK = "var(--color-ink)";
const COBALT = "var(--color-cobalt)";
const PAPER = "var(--color-paper)";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const ease = [0.16, 1, 0.3, 1] as const;

/* Code editor that types itself (web side) */
type Tok = [string, "k" | "f" | "c"];
const CODE: Tok[][] = [
  [["<Store", "k"], [" theme=", "f"], ['"premium"', "c"], [">", "k"]],
  [["  ", "f"], ["<Hero />", "k"]],
  [["  ", "f"], ["<Products", "k"], [" grid ", "f"], ["/>", "k"]],
  [["  ", "f"], ["<Checkout", "k"], [" fast ", "f"], ["/>", "k"]],
  [["</Store>", "k"]],
];
const LINE_LEN = CODE.map((l) => l.reduce((n, [t]) => n + t.length, 0));
const TOTAL = LINE_LEN.reduce((a, b) => a + b, 0);
const TICK = 55; // ms per character
const HOLD = 55; // ticks to hold the finished code before retyping

function CodeCard({ reduce }: { reduce: boolean | null }) {
  const [n, setN] = useState(reduce ? TOTAL : 0);
  useEffect(() => {
    if (reduce) return;
    let i = 0;
    let id = 0;
    const start = window.setTimeout(() => {
      id = window.setInterval(() => {
        i = i >= TOTAL + HOLD ? 0 : i + 1;
        setN(Math.min(i, TOTAL));
      }, TICK);
    }, 1300);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, [reduce]);

  // which line the cursor is on
  let left = n;
  let cursorLine = CODE.length - 1;
  for (let l = 0; l < CODE.length; l++) {
    if (left <= LINE_LEN[l]) {
      cursorLine = l;
      break;
    }
    left -= LINE_LEN[l];
  }

  const X = 80;
  const Y = 1090;
  const W = 440;
  let budget = n;
  return (
    <g>
      <rect x={X} y={Y} width={W} height="272" rx="20" fill={PAPER} stroke={INK} strokeOpacity="0.12" strokeWidth="2" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={X + 28 + i * 22} cy={Y + 30} r="6" fill={INK} fillOpacity="0.14" />
      ))}
      <text x={X + 104} y={Y + 37} fontFamily={MONO} fontSize="19" fill={INK} fillOpacity="0.45">
        store.tsx
      </text>
      <line x1={X} x2={X + W} y1={Y + 58} y2={Y + 58} stroke={INK} strokeOpacity="0.08" strokeWidth="2" />
      <g fontFamily={MONO} fontSize="21">
        {CODE.map((line, l) => {
          const y = Y + 98 + l * 37;
          const shown = Math.max(0, Math.min(budget, LINE_LEN[l]));
          budget -= LINE_LEN[l];
          let room = shown;
          return (
            <g key={l}>
              <text x={X + 26} y={y} fill={INK} fillOpacity="0.22">
                {l + 1}
              </text>
              <text x={X + 64} y={y} xmlSpace="preserve">
                {line.map(([t, kind], ti) => {
                  const part = t.slice(0, Math.max(0, room));
                  room -= t.length;
                  if (!part) return null;
                  return (
                    <tspan
                      key={ti}
                      fill={kind === "k" ? COBALT : INK}
                      fillOpacity={kind === "k" ? 1 : kind === "f" ? 0.72 : 0.38}
                      fontWeight={kind === "k" ? 600 : 400}
                    >
                      {part}
                    </tspan>
                  );
                })}
                {l === cursorLine && (
                  <tspan fill={COBALT}>
                    {"▍"}
                    {!reduce && (
                      <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.5;0.5;1" dur="1s" repeatCount="indefinite" />
                    )}
                  </tspan>
                )}
              </text>
            </g>
          );
        })}
      </g>
    </g>
  );
}

/* Agent workflow (AI side). Boxes: x, y, w, label */
const NODE_H = 54;
const NODES = {
  msg: { x: 1490, y: 1040, w: 160, label: "message" },
  llm: { x: 1690, y: 1112, w: 170, label: "LLM" },
  reply: { x: 1915, y: 1026, w: 150, label: "reply" },
  notify: { x: 1925, y: 1206, w: 160, label: "notify" },
};
const midL = (n: { x: number; y: number }) => [n.x, n.y + NODE_H / 2];
const midR = (n: { x: number; y: number; w: number }) => [n.x + n.w, n.y + NODE_H / 2];
const wire = (a: number[], b: number[]) => {
  const k = (b[0] - a[0]) * 0.55;
  return `M${a[0]},${a[1]} C${a[0] + k},${a[1]} ${b[0] - k},${b[1]} ${b[0]},${b[1]}`;
};
const WIRES = [
  { d: wire(midR(NODES.msg), midL(NODES.llm)), at: 0 },
  { d: wire(midR(NODES.llm), midL(NODES.reply)), at: 0.45 },
  { d: wire(midR(NODES.llm), midL(NODES.notify)), at: 0.5 },
];
const CYCLE = 2.6; // seconds for one message to flow through

export function ShoulderArt() {
  const reduce = useReducedMotion();
  const draw = (delay: number, duration = 0.9) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration, ease, delay },
        };
  const pop = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, scale: 0.4 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.5, ease, delay },
        };
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease, delay },
        };

  return (
    <g aria-hidden mask="url(#body-out)">
      <defs>
        <filter id="body-soft" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <mask id="body-out" maskUnits="userSpaceOnUse" x="0" y="0" width="2152" height="1536">
          <rect width="2152" height="1536" fill="#fff" />
          <path d={BODY} fill="#000" filter="url(#body-soft)" />
        </mask>
        <pattern id="grid8" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="1.6" cy="1.6" r="1.6" fill={INK} fillOpacity="0.16" />
        </pattern>
        <radialGradient id="grid-fade">
          <stop offset="0.35" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="grid-mask" maskUnits="userSpaceOnUse" x="1450" y="980" width="702" height="480">
          <ellipse cx="1800" cy="1220" rx="350" ry="240" fill="url(#grid-fade)" />
        </mask>
      </defs>

      {/* ---------------- LEFT: AI / code ---------------- */}
      <motion.g {...fade(0.9)}>
        <CodeCard reduce={reduce} />
      </motion.g>

      {/* ---------------- RIGHT: AI / agent workflow ---------------- */}
      <g transform="translate(0 30)">
        <motion.rect
          x="1450"
          y="980"
          width="702"
          height="480"
          fill="url(#grid8)"
          mask="url(#grid-mask)"
          {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1, delay: 0.7 } })}
        />

        {/* wires */}
        {WIRES.map((w, i) => (
          <motion.path key={i} d={w.d} fill="none" stroke={INK} strokeOpacity="0.28" strokeWidth="2.4" {...draw(1 + i * 0.15, 0.8)} />
        ))}

        {/* data flowing along the wires */}
        {!reduce &&
          WIRES.map((w, i) => {
            const t0 = w.at;
            const t1 = Math.min(0.95, t0 + 0.38);
            return (
              <circle key={i} r="6.5" fill={COBALT} opacity="0">
                <animateMotion
                  path={w.d}
                  dur={`${CYCLE}s`}
                  begin="1.8s"
                  repeatCount="indefinite"
                  keyPoints="0;0;1;1"
                  keyTimes={`0;${t0};${t1};1`}
                  calcMode="linear"
                />
                <animate
                  attributeName="opacity"
                  values="0;0;1;1;0;0"
                  keyTimes={`0;${t0};${t0 + 0.02};${t1 - 0.02};${t1};1`}
                  dur={`${CYCLE}s`}
                  begin="1.8s"
                  repeatCount="indefinite"
                />
              </circle>
            );
          })}

        {/* nodes */}
        {Object.entries(NODES).map(([k, n], i) => {
          const hot = k === "llm";
          return (
            <motion.g key={k} style={{ transformOrigin: `${n.x + n.w / 2}px ${n.y + NODE_H / 2}px` }} {...pop(0.85 + i * 0.12)}>
              <rect
                x={n.x}
                y={n.y}
                width={n.w}
                height={NODE_H}
                rx="16"
                fill={hot ? COBALT : PAPER}
                stroke={hot ? COBALT : INK}
                strokeOpacity={hot ? 1 : 0.16}
                strokeWidth="2"
              />
              {/* port dots */}
              {k !== "msg" && <circle cx={n.x} cy={n.y + NODE_H / 2} r="5" fill={PAPER} stroke={INK} strokeOpacity="0.4" strokeWidth="2" />}
              {k !== "reply" && k !== "notify" && (
                <circle cx={n.x + n.w} cy={n.y + NODE_H / 2} r="5" fill={PAPER} stroke={hot ? PAPER : INK} strokeOpacity={hot ? 1 : 0.4} strokeWidth="2" />
              )}
              <text
                x={n.x + 24}
                y={n.y + NODE_H / 2 + 7}
                fontFamily={MONO}
                fontSize="20"
                fontWeight={hot ? 700 : 500}
                fill={hot ? PAPER : INK}
                fillOpacity={hot ? 1 : 0.62}
              >
                {n.label}
                {k === "reply" && <tspan fill={COBALT} fillOpacity="1"> {"✓"}</tspan>}
              </text>
              {/* LLM "thinking" dots */}
              {hot &&
                [0, 1, 2].map((d) => (
                  <circle key={d} cx={n.x + 92 + d * 16} cy={n.y + NODE_H / 2} r="4" fill={PAPER} opacity={reduce ? 0.8 : 0.3}>
                    {!reduce && (
                      <animate
                        attributeName="opacity"
                        values="0.3;1;0.3"
                        dur="1.2s"
                        begin={`${d * 0.2}s`}
                        repeatCount="indefinite"
                      />
                    )}
                  </circle>
                ))}
            </motion.g>
          );
        })}

        <motion.text {...fade(1.6)} x="1494" y="1012" fontFamily={MONO} fontSize="18" fill={INK} fillOpacity="0.4">
          agent.flow
        </motion.text>
      </g>
    </g>
  );
}
