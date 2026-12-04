import { testimonials } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Testimonials() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {testimonials.map((t, i) => (
        <Reveal key={i} delay={i * 0.1} className="flex h-full flex-col justify-between rounded-[28px] bg-ink/[0.035] p-8">
          <div>
            <span aria-hidden className="font-display text-6xl leading-none text-cobalt">“</span>
            <p className="mt-2 text-[18px] leading-relaxed">{t.quote}</p>
          </div>
          <div className="mt-10 flex items-center gap-4">
            <span className="grid size-11 place-items-center rounded-full bg-ink font-display text-sm font-semibold text-paper">
              {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
            </span>
            <div>
              <p className="font-medium">{t.name}</p>
              <p className="text-[13px] text-ink/50">{t.role}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
