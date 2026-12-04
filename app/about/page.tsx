import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Container, SectionHead } from "@/components/Section";
import { Reveal, SplitText } from "@/components/Reveal";
import { CareerTimeline, SkillLevels } from "@/components/Charts";
import { ProofStrip } from "@/components/ProofStrip";
import { MagneticButton } from "@/components/Magnetic";
import { AboutTelescope } from "@/components/AboutTelescope";

export const metadata: Metadata = pageMeta({
  title: "About",
  description:
    "From astronomy competitions in Dhaka to AI engineering at Sejong University in Seoul. IAAC gold medalist, AI product engineer and freelance web designer.",
  path: "/about",
});

const values = [
  { t: "Clarity first", b: "If a result is hard to understand, it is not finished. I design outputs people can act on." },
  { t: "Taste matters", b: "Good engineering deserves good design. Every pixel and every word is a choice." },
  { t: "Ship and learn", b: "Small, real releases beat big plans. I build, measure, then improve." },
];


export default function About() {
  return (
    <>
      <AboutTelescope />

      <section className="pb-20 pt-16 md:pb-32 md:pt-24">
        <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div>
            <p className="mb-8 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.2em] text-ink/50">
              <span className="h-px w-8 bg-cobalt" /> About me
            </p>
            <h1 className="text-huge font-semibold">
              <SplitText text="I read the stars. Then I learned to read data." highlight={["stars.", "data."]} />
            </h1>
            <Reveal delay={0.3}>
              <div className="mt-10 max-w-xl space-y-5 text-[18px] leading-relaxed text-ink/70">
                <p>
                  Hi, I&apos;m Amit. I grew up in Dhaka, Bangladesh, where astronomy was my first love. I won a gold medal at the International
                  Astronomy and Astrophysics Competition and searched real telescope data for asteroids with a NASA-partnered campaign.
                </p>
                <p>
                  That curiosity took me to Seoul, where I study Computer Science and Engineering at Sejong University. Today I build AI products
                  and design premium websites for brands, always with the same goal: make complex things clear and useful.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.4} className="mt-10">
              <MagneticButton href="/contact">Get in touch</MagneticButton>
            </Reveal>
          </div>
          <ProofStrip grid />
        </Container>
      </section>

      <section className="pb-28 md:pb-40">
        <Container>
          <SectionHead eyebrow="How I work" title="Three things I care about." highlight={["care"]} />
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.08} className="rounded-[28px] bg-ink/[0.035] p-8 md:p-10">
                <p className="font-display text-[15px] text-cobalt">0{i + 1}</p>
                <h3 className="mt-10 font-display text-2xl font-semibold">{v.t}</h3>
                <p className="mt-3 leading-relaxed text-ink/65">{v.b}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-28 md:pb-40">
        <Container>
          <SectionHead eyebrow="Skills" title="What I bring to a team." highlight={["team."]} />
          <SkillLevels />
          <Reveal className="mt-14 grid gap-6 md:mt-20 md:grid-cols-[1fr_1.4fr] md:gap-16">
            <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight">
              Still leveling up.
            </h3>
            <div className="max-w-2xl space-y-4 text-[18px] leading-relaxed text-ink/70">
              <p>I never stop learning. I like trying new things, new tools and new places, because each one teaches me something.</p>
              <p>I also keep working on the skills I already have. None of these bars is finished. They are all still moving up.</p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pb-28 md:pb-40">
        <Container>
          <SectionHead eyebrow="Journey" title="The road so far." highlight={["far."]} />
          <CareerTimeline />
        </Container>
      </section>

    </>
  );
}
