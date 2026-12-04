import { EyeHero } from "@/components/EyeHero";
import { ConstellationSection } from "@/components/ConstellationSection";
import { Container, SectionHead } from "@/components/Section";
import { Testimonials } from "@/components/Testimonials";
import { CountUp } from "@/components/CountUp";
import { Flag } from "@/components/Flag";
import { Reveal, SplitText } from "@/components/Reveal";
import { type Stat } from "@/lib/data";
import { HOME_DESCRIPTION, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ description: HOME_DESCRIPTION, path: "" });

const numbers: Stat[] = [
  { value: 97, suffix: "%", label: "score for my IAAC gold medal" },
  { value: 15.56, decimals: 2, label: "RMSE cycles on NASA engine data" },
  { value: 3, label: "client products shipped" },
  { value: 3, label: "years as a content manager in astronomy" },
];

export default function Home() {
  return (
    <>
      <EyeHero />

      {/* Short intro, then straight into the 3D story */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-10 md:grid-cols-[1.25fr_1fr] md:items-end md:gap-16">
            <div>
              <p className="mb-6 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.2em] text-ink/50">
                <span className="h-px w-8 bg-cobalt" /> Hello, I&apos;m Amit
              </p>
              <h2 className="text-big font-medium">
                <SplitText
                  text="Stars taught me to read data. Now I build AI that puts it to work."
                  highlight={["Stars", "data", "AI", "work."]}
                />
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-8">
              {numbers.map((n, i) => (
                <Reveal key={n.label} delay={i * 0.06} className="border-t border-ink/10 pt-4">
                  <p className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
                    <CountUp stat={n} />
                  </p>
                  <p className="mt-2 max-w-[220px] text-[14px] leading-snug text-ink/60">{n.label}</p>
                  {n.flag && <Flag className="mt-2">confirm</Flag>}
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ConstellationSection />

      {/* Testimonials */}
      <section className="py-24 md:py-32">
        <Container>
          <SectionHead eyebrow="Kind words" title="People I've built with." highlight={["built"]} />
          <Testimonials />
        </Container>
      </section>

    </>
  );
}
