import { site } from "@/lib/data";

/** Dashed cobalt badge marking a placeholder or sample number. */
export function Flag({ children = "replace", className = "" }: { children?: React.ReactNode; className?: string }) {
  if (!site.showFlags) return null;
  return (
    <span className={`flag ${className}`} title="Placeholder: replace with real content">
      <span aria-hidden>⚑</span>
      {children}
    </span>
  );
}
