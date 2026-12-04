"use client";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

type W = Window & { __lenis?: Lenis };

export function SmoothScroll() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // lerp (not a fixed duration) keeps scrolling smooth but responsive:
    // the page follows the wheel closely instead of gliding for ~1s.
    const lenis = new Lenis({ lerp: 0.14, wheelMultiplier: 1.1, anchors: true });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    (window as W).__lenis = lenis;
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      (window as W).__lenis = undefined;
    };
  }, []);
  useEffect(() => {
    const lenis = (window as W).__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
