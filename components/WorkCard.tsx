"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import type { Project } from "@/lib/data";
import { CountUp } from "./CountUp";
import { Flag } from "./Flag";
import { ProjectCover } from "./ProjectCover";
import { Arrow } from "./Icons";

export function WorkCard({ p, i = 0, large = false }: { p: Project; i?: number; large?: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: (i % 2) * 0.12 }}
    >
      <Link href={`/portfolio/${p.slug}`} className="group block" data-cursor="hover">
        <div className={`relative overflow-hidden rounded-[28px] bg-ink/5 ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
          <div className="size-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
            <ProjectCover kind={p.cover} />
          </div>
          {/* metric chip */}
          <div className="absolute bottom-4 left-4 rounded-2xl bg-paper/95 px-4 py-3 md:bottom-5 md:left-5 md:px-5 md:py-3.5 shadow-[0_20px_40px_-20px_rgba(17,24,39,0.5)] backdrop-blur">
            <p className="font-display text-[22px] font-semibold leading-none tracking-tight text-cobalt md:text-[28px]">
              <CountUp stat={p.metric} />
            </p>
            <p className="mt-1.5 flex items-center gap-2 text-[12px] text-ink/60">
              {p.metric.label} {p.metric.flag && <Flag>sample</Flag>}
            </p>
          </div>
          <span className="absolute right-5 top-5 grid size-12 -translate-y-2 place-items-center rounded-full bg-paper text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:bg-cobalt group-hover:text-paper group-hover:opacity-100">
            <Arrow />
          </span>
        </div>
        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <p className="text-[13px] text-ink/50">
              {p.category} · {p.year}
            </p>
            <h3 className="mt-2 max-w-xl font-display text-[22px] font-semibold leading-snug tracking-tight md:text-[26px]">
              <span className="link-u">{p.title}</span>
            </h3>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
