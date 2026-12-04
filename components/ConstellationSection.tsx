"use client";
import { motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef } from "react";

const NeuralConstellation = dynamic(() => import("./NeuralConstellation"), { ssr: false });

const steps = [
  { n: "01", k: "Learn", t: "Find the signal in the noise.", b: "Stars, sensors, customers. Everything starts as raw data." },
  { n: "02", k: "Predict", t: "Turn patterns into foresight.", b: "Models learn the shape of the data and see what comes next." },
  { n: "03", k: "Ship", t: "Put it in people's hands.", b: "A prediction is only useful when it lives inside a product." },
];

function Step({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const a = i / 3;
  const b = (i + 1) / 3;
  const opacity = useTransform(
    progress,
    i === 0 ? [0, b - 0.03, b] : i === 1 ? [a - 0.025, a + 0.025, b - 0.03, b] : [a - 0.025, a + 0.025, 1],
    i === 0 ? [1, 1, 0] : i === 1 ? [0, 1, 1, 0] : [0, 1, 1]
  );
  const y = useTransform(progress, i === 0 ? [0, 1] : [a - 0.04, a + 0.04], i === 0 ? [0, 0] : [40, 0]);
  const s = steps[i];
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-x-0 bottom-0">
      <p className="mb-4 font-display text-[13px] font-medium uppercase tracking-[0.25em] text-cobalt">
        {s.n} · {s.k}
      </p>
      <h3 className="text-huge max-w-3xl font-semibold text-paper">{s.t}</h3>
      <p className="mt-5 max-w-md text-[17px] leading-relaxed text-paper/60">{s.b}</p>
    </motion.div>
  );
}

function Dot({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const w = useTransform(progress, [i / 3, (i + 1) / 3], ["0%", "100%"]);
  return (
    <div className="flex items-center gap-3">
      <span className="font-display text-[12px] text-paper/50">{steps[i].n}</span>
      <div className="h-px w-10 overflow-hidden bg-paper/15 md:w-16">
        <motion.div style={{ width: w }} className="h-full bg-cobalt" />
      </div>
    </div>
  );
}

export function ConstellationSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const active = useInView(ref, { margin: "200px 0px" });

  return (
    <section ref={ref} className="relative h-[340vh] bg-ink" aria-label="From data to product">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0">
          <NeuralConstellation progress={scrollYProgress} active={active} />
        </div>
        {/* soft vignette */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(17,24,39,0.85)_100%)]" />

        <div className="pointer-events-none relative mx-auto flex h-full max-w-[1440px] flex-col justify-between px-5 pb-14 pt-28 md:px-10 md:pb-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <p className="whitespace-nowrap text-[13px] uppercase tracking-[0.2em] text-paper/50">
              From data to product
            </p>
            <div className="flex gap-4">
              {[0, 1, 2].map((i) => (
                <Dot key={i} i={i} progress={scrollYProgress} />
              ))}
            </div>
          </div>
          <div className="relative h-[220px] md:h-[260px]">
            {[0, 1, 2].map((i) => (
              <Step key={i} i={i} progress={scrollYProgress} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
