import type { ReactNode } from "react";
import { Reveal, SplitText } from "./Reveal";

export function SectionHead({
  eyebrow,
  title,
  highlight = [],
  aside,
  className = "",
}: {
  eyebrow: string;
  title: string;
  highlight?: string[];
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mb-14 grid gap-8 md:mb-20 md:grid-cols-[1fr_auto] md:items-end ${className}`}>
      <div>
        <Reveal>
          <p className="mb-5 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.2em] text-ink/50">
            <span className="h-px w-8 bg-cobalt" />
            {eyebrow}
          </p>
        </Reveal>
        <h2 className="text-huge max-w-4xl font-semibold">
          <SplitText text={title} highlight={highlight} />
        </h2>
      </div>
      {aside && <Reveal delay={0.2}>{aside}</Reveal>}
    </div>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1440px] px-5 md:px-10 ${className}`}>{children}</div>;
}
