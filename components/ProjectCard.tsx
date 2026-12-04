"use client";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import type { CoverKind } from "@/lib/data";
import { ProjectCover } from "./ProjectCover";
import { Flag } from "./Flag";

type Props = {
  href: string;
  title: string;
  meta: string;
  cover: CoverKind;
  external?: boolean; // opens GitHub in a new tab
  tag?: string; // small label next to the arrow, e.g. "Case study" or "GitHub"
  flag?: boolean;
  index?: number; // position in the grid, for the stagger
};

const ease = [0.16, 1, 0.3, 1] as const;
const TILT = 5; // max degrees

/** Grid card: cover, title, meta.
    Enter: the card rises in, the cover wipes up from the bottom and settles from a slight zoom.
    Hover: the card tilts toward the mouse and the cover zooms a little. Click: a small press. */
export function ProjectCard({ href, title, meta, cover, external, tag, flag, index = 0 }: Props) {
  const reduce = useReducedMotion();
  const delay = (index % 3) * 0.09 + Math.floor(index / 3) * 0.05;

  // tilt toward the mouse
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-TILT, TILT]), { stiffness: 180, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [TILT, -TILT]), { stiffness: 180, damping: 18 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const cls =
    "group block h-full rounded-[22px] border border-ink/10 bg-paper p-3 transition-[box-shadow,border-color,scale] duration-300 hover:border-ink/15 hover:shadow-[0_30px_60px_-30px_rgba(17,24,39,0.4)] active:scale-[0.97]";

  const body = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-ink/[0.04]">
        <motion.div
          className="size-full"
          variants={{
            hidden: { y: "100%", scale: 1.18 },
            show: { y: "0%", scale: 1, transition: { y: { duration: 1, ease, delay: delay + 0.15 }, scale: { duration: 1.4, ease, delay: delay + 0.15 } } },
          }}
        >
          <div className="size-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]">
            <ProjectCover kind={cover} />
          </div>
        </motion.div>
      </div>
      <motion.div
        className="flex items-start justify-between gap-3 px-2 pb-2 pt-4"
        variants={{
          hidden: { opacity: 0, y: 12 },
          show: { opacity: 1, y: 0, transition: { duration: 0.7, ease, delay: delay + 0.45 } },
        }}
      >
        <div>
          <h2 className="font-display text-[18px] font-semibold leading-snug tracking-tight transition-colors duration-200 group-hover:text-cobalt">
            {title}
          </h2>
          <p className="mt-1 flex items-center gap-2 text-[14px] text-ink/50">
            {meta} {flag && <Flag>confirm</Flag>}
          </p>
        </div>
        <span className="mt-1 shrink-0 whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.1em] text-ink/35 transition-colors duration-200 group-hover:text-cobalt">
          {tag}{" "}
          <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-px">
            {external ? "↗" : "→"}
          </span>
        </span>
      </motion.div>
    </>
  );

  return (
    <motion.div
      className="h-full"
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      variants={{
        hidden: { opacity: 0, y: 48 },
        show: { opacity: 1, y: 0, transition: { duration: 0.9, ease, delay } },
      }}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-8% 0px" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {external ? (
        <a href={href} target="_blank" rel="noreferrer" className={cls}>
          {body}
        </a>
      ) : (
        <Link href={href} className={cls}>
          {body}
        </Link>
      )}
    </motion.div>
  );
}
