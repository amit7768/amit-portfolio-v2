import { awards } from "@/lib/data";
import { AwardIcon } from "./Icons";
import { Reveal } from "./Reveal";

/** grid: 2x2 always (used beside the About intro). Default: 2x2 on phones, 4 in a row on desktop. */
export function ProofStrip({ grid = false }: { grid?: boolean }) {
  return (
    <div className={`grid grid-cols-2 border-y border-ink/10 ${grid ? "" : "md:grid-cols-4"}`}>
      {awards.map((a, i) => (
        <Reveal
          key={a.title}
          delay={i * 0.08}
          className={`group flex items-center gap-4 px-2 py-8 ${grid ? "md:px-5" : "md:px-8"} ${i % 2 ? "" : "border-r border-ink/10"} ${i === 1 && !grid ? "md:border-r" : ""} ${i < 2 ? `border-b border-ink/10 ${grid ? "" : "md:border-b-0"}` : ""}`}
        >
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-ink/[0.05] text-ink transition-colors duration-300 group-hover:bg-cobalt group-hover:text-paper">
            <AwardIcon name={a.icon} />
          </span>
          <div>
            <p className="font-display text-[17px] font-semibold leading-tight">{a.title}</p>
            <p className="text-[14px] text-ink/55">{a.detail}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
