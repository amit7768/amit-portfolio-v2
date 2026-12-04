"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { site } from "@/lib/data";

export function CopyEmail({ big = false }: { big?: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };
  return (
    <button onClick={copy} className={`group relative text-left ${big ? "whitespace-nowrap text-[6.4vw] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-[clamp(1.9rem,3.4vw,3.25rem)]" : "text-lg font-medium"}`} aria-label="Copy email address">
      <span className={`link-u transition-colors ${big ? "" : "break-all"} group-hover:text-cobalt`}>{site.email}</span>
      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -top-9 left-0 rounded-full bg-cobalt px-3 py-1 text-[13px] font-medium tracking-normal text-paper"
          >
            Copied ✓
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
