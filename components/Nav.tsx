"use client";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/data";

const links = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160);
    setScrolled(y > 20);
  });
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow] duration-300 ${
          scrolled ? "bg-paper/80 shadow-[0_1px_0_rgba(17,24,39,0.06)] backdrop-blur-xl" : ""
        }`}
      >
        <nav className="track-w mx-auto flex h-20 items-center justify-between px-5 md:px-10">
          <Link href="/" className="ml-2 font-display text-[18px] font-semibold tracking-tight transition-colors duration-200 hover:text-cobalt md:ml-10" aria-label="Home">
            {site.name}
          </Link>

          <ul className="hidden items-center gap-9 md:flex">
            {links.map((l) => {
              const active = pathname === l.href || pathname.startsWith(l.href + "/");
              return (
                <li key={l.href}>
                  <Link href={l.href} className="relative text-[15px] text-ink/70 transition-colors duration-150 hover:text-ink">
                    {l.label}
                    {active && (
                      <motion.span layoutId="nav-dot" className="absolute -bottom-2 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-cobalt" />
                    )}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/contact"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-[14px] font-medium text-paper transition-[background-color,transform] duration-200 hover:bg-cobalt active:scale-[0.96]"
              >
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-cobalt opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-cobalt" />
                </span>
                Hire me
              </Link>
            </li>
          </ul>

          <button
            className="relative z-50 flex size-11 items-center justify-center rounded-full border border-ink/10 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <span className={`absolute h-[1.5px] w-5 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute h-[1.5px] w-5 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-end bg-paper px-6 pb-12 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="space-y-2">
              {[{ href: "/", label: "Home" }, ...links].map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.04, duration: 0.35 }}>
                  <Link href={l.href} className="font-display text-5xl font-semibold tracking-tight">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
